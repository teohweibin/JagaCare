import type { AnalysisResult, Language, ResultCopy, Verdict } from '../types';
import { getWaitCopy } from './demoAnalysis';

/** 'unreadable': the photo itself is the problem. 'failed': the check could not be done. */
export type ImageCheckProblem = 'unreadable' | 'failed';

export class ImageCheckError extends Error {
  constructor(readonly problem: ImageCheckProblem) {
    super(problem);
  }
}

interface ImageExplanation extends Omit<ResultCopy, 'red_flags'> {
  clue_explanations: string[];
}

type ImageAnswer = Record<Language, ImageExplanation> & {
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
    throw new ImageCheckError('unreadable');
  } finally {
    URL.revokeObjectURL(url);
  }
}

function toResult(answer: ImageAnswer, language: Language): AnalysisResult {
  // Never call a photo safe if it asks for money, codes, links or apps. The explanation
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

/** Sends a photo to our own /api/check-image route. Throws ImageCheckError if there is no answer. */
export async function checkImage(
  file: File,
  language: Language,
  signal: AbortSignal
): Promise<AnalysisResult> {
  const photo = await shrinkPhoto(file);
  let answer: ImageAnswer | null = null;
  try {
    const res = await fetch('/api/check-image', {
      method: 'POST',
      body: photo,
      headers: { 'Content-Type': 'image/jpeg' },
      signal,
    });
    if (res.ok) answer = await res.json();
  } catch (err) {
    if (signal.aborted) throw err;
  }
  if (!answer?.available) throw new ImageCheckError('failed');
  if (!answer.readable) throw new ImageCheckError('unreadable');
  return toResult(answer, language);
}
