import type { AnalysisResult, Language, ResultCopy, SubmittedInput, Verdict } from '../types';
import { analyzeDemo, getWaitCopy } from './demoAnalysis';

/** 'unreadable': the photo or recording itself is the problem. 'failed': the check could not be done. */
export type CheckProblem = 'unreadable' | 'failed';

export class ContentCheckError extends Error {
  constructor(readonly problem: CheckProblem) {
    super(problem);
  }
}

interface Explanation extends Omit<ResultCopy, 'red_flags'> {
  clue_explanations: string[];
}

type Answer = Record<Language, Explanation> & {
  available: true;
  readable: boolean;
  verdict: Verdict;
  risky_request: boolean;
  clues: string[];
  phone_numbers: string[];
};

// Vercel accepts at most 4.5 MB, so photos are redrawn smaller. Limiting the area rather than
// the longest side keeps the words in long scrolling screenshots readable.
const MAX_PIXELS = 4_000_000;

async function shrinkPhoto(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const scale = Math.min(1, Math.sqrt(MAX_PIXELS / (img.naturalWidth * img.naturalHeight)));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No canvas');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
    if (!blob) throw new Error('Could not redraw photo');
    return blob;
  } catch {
    throw new ContentCheckError('unreadable');
  } finally {
    URL.revokeObjectURL(url);
  }
}

function toResult(answer: Answer, language: Language): AnalysisResult {
  // Never call anything safe if it asks for money, codes, links or apps. The explanation
  // would still say "safe", so use the standard "wait and check" words instead.
  const overrule = answer.verdict === 'SAFE' && answer.risky_request;
  const copyFor = (lang: Language): ResultCopy => {
    if (overrule) return getWaitCopy(lang);
    const { clue_explanations, ...copy } = answer[lang];
    return {
      ...copy,
      red_flags: answer.clues
        .map((clue, i) => ({ quoted_clue: clue, plain_explanation: clue_explanations[i] ?? '' }))
        .filter((flag) => flag.plain_explanation),
    };
  };
  return {
    verdict: overrule ? 'WAIT' : answer.verdict,
    ...copyFor(language),
    extracted_phone_numbers: answer.phone_numbers,
    translations: { en: copyFor('en'), ms: copyFor('ms'), zh: copyFor('zh') },
  };
}

// Phones label the same recording in different ways, and WhatsApp's .opus files often have no label.
function audioType(file: File): string {
  const name = file.name.toLowerCase();
  if (/ogg|opus/.test(file.type) || /\.(ogg|opus|oga)$/.test(name)) return 'audio/ogg';
  if (/mp4|m4a/.test(file.type) || /\.(m4a|mp4)$/.test(name)) return 'audio/mp4';
  if (/mpeg|mp3/.test(file.type) || name.endsWith('.mp3')) return 'audio/mpeg';
  if (/wav/.test(file.type) || name.endsWith('.wav')) return 'audio/wav';
  return file.type;
}

async function askServer(body: Blob, signal: AbortSignal): Promise<Answer> {
  let answer: Answer | null = null;
  try {
    const res = await fetch('/api/check-content', {
      method: 'POST',
      body,
      headers: { 'Content-Type': body.type },
      signal,
    });
    if (res.ok) answer = await res.json();
  } catch (err) {
    if (signal.aborted) throw err;
  }
  if (!answer?.available) throw new ContentCheckError('failed');
  if (!answer.readable) throw new ContentCheckError('unreadable');
  return answer;
}

/** Checks a message, photo or voice note. Photos and voice notes throw if there is no answer. */
export async function checkContent(
  input: SubmittedInput,
  language: Language,
  signal: AbortSignal
): Promise<AnalysisResult> {
  if (input.type === 'text') {
    try {
      const body = new Blob([input.text ?? ''], { type: 'text/plain' });
      return toResult(await askServer(body, signal), language);
    } catch (err) {
      if (signal.aborted) throw err;
      // The word rules can spot some scams, but cannot tell that a message is safe.
      const local = analyzeDemo(input, language);
      return local.verdict === 'SAFE' ? { ...local, verdict: 'WAIT', ...getWaitCopy(language) } : local;
    }
  }
  const file = input.rawFile;
  if (!file) throw new ContentCheckError('failed');
  const body =
    input.type === 'image' ? await shrinkPhoto(file) : new Blob([file], { type: audioType(file) });
  return toResult(await askServer(body, signal), language);
}
