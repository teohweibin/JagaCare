import { useCallback, useEffect, useRef, useState } from 'react';
import type { Language } from '../types';

/** Accents to use for each language, best first. */
const ACCENTS: Record<Language, string[]> = {
  en: ['en-my', 'en-sg', 'en-gb', 'en-au', 'en-in', 'en-us', 'en'],
  // Indonesian is close to Malay, and far clearer than an English voice reading Malay
  ms: ['ms-my', 'ms', 'id-id', 'id'],
  zh: ['zh-cn', 'zh-sg', 'zh-my', 'zh-hans', 'zh-tw', 'zh-hant', 'zh', 'yue'],
};

const DEFAULT_LOCALE: Record<Language, string> = { en: 'en-MY', ms: 'ms-MY', zh: 'zh-CN' };

// Robotic or joke voices that come with Macs and iPhones, and the basic voice on Linux
const ROBOTIC =
  /eloquence|speech\.synthesis\.voice|espeak|^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox)\b/i;
const NATURAL = /natural|neural|premium|enhanced|siri|google|优化|增强|高音质/i;

const PROBLEM: Record<Language, string> = {
  en: 'This phone cannot read English aloud. Please read the words on the screen, or ask family to help.',
  ms: 'Telefon ini tidak ada suara Bahasa Melayu. Sila baca di skrin, atau minta bantuan keluarga.',
  zh: '这部手机没有中文语音。请看屏幕上的文字，或请家人帮忙念。',
};

/** The most natural voice for a language, or null when the device has none that fits. */
export function pickVoice(voices: SpeechSynthesisVoice[], language: Language): SpeechSynthesisVoice | null {
  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -Infinity;
  for (const voice of voices) {
    // Android writes ms_MY and may call Mandarin "cmn"
    const locale = voice.lang.toLowerCase().replace(/_/g, '-').replace(/^cmn\b/, 'zh');
    const rank = ACCENTS[language].findIndex((a) => locale === a || locale.startsWith(`${a}-`));
    if (rank < 0) continue;
    let score = -rank * 10;
    if (ROBOTIC.test(voice.name) || ROBOTIC.test(voice.voiceURI)) score -= 1000;
    if (NATURAL.test(voice.name) || NATURAL.test(voice.voiceURI)) score += 5;
    if (score > bestScore) {
      best = voice;
      bestScore = score;
    }
  }
  return best;
}

/** Short pieces, because Chrome can stop partway through a long text. */
export function splitForSpeech(text: string): string[] {
  const sentences = text
    .replace(/([。！？.!?])\s*\.(?=\s|$)/g, '$1')
    .replace(/([。！？])\s*/g, '$1\n')
    .replace(/([.!?])\s+/g, '$1\n')
    .split('\n');
  const pieces: string[] = [];
  for (const sentence of sentences) {
    const s = sentence.trim();
    if (!s) continue;
    const last = pieces.length - 1;
    // Keep "1." with the step that follows it
    if (last >= 0 && /^\d+\.$/.test(pieces[last])) pieces[last] += ` ${s}`;
    else pieces.push(s);
  }
  return pieces;
}

/** Some browsers load their voices a moment after the page opens. */
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  const synth = window.speechSynthesis;
  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      synth.removeEventListener?.('voiceschanged', finish);
      resolve(synth.getVoices());
    };
    const timer = setTimeout(finish, 1000);
    synth.addEventListener?.('voiceschanged', finish);
  });
}

export function useReadAloud(language: Language) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [problem, setProblem] = useState('');
  // Goes up on every start and stop, so an old reading cannot change the button of a new one
  const run = useRef(0);

  const stop = useCallback(() => {
    run.current += 1;
    if (supported) window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setProblem('');
  }, [supported]);

  useEffect(() => {
    if (supported) window.speechSynthesis.getVoices();
    return stop;
  }, [supported, language, stop]);

  const toggle = (text: string) => {
    if (isSpeaking) {
      stop();
      return;
    }
    stop();
    if (!supported) {
      setProblem(PROBLEM[language]);
      return;
    }
    const thisRun = run.current;
    setIsSpeaking(true);

    const speak = (voices: SpeechSynthesisVoice[]) => {
      if (run.current !== thisRun) return;
      const voice = pickVoice(voices, language);
      // Stay silent rather than let an English voice read Malay or Chinese
      if (!voice && voices.length > 0) {
        setIsSpeaking(false);
        setProblem(PROBLEM[language]);
        return;
      }
      const pieces = splitForSpeech(text);
      const done = () => {
        if (run.current === thisRun) setIsSpeaking(false);
      };
      pieces.forEach((piece, i) => {
        const utterance = new SpeechSynthesisUtterance(piece);
        utterance.lang = voice?.lang ?? DEFAULT_LOCALE[language];
        if (voice) utterance.voice = voice;
        utterance.rate = 0.88;
        utterance.onerror = done;
        if (i === pieces.length - 1) utterance.onend = done;
        window.speechSynthesis.speak(utterance);
      });
    };

    // Speak straight away when possible: iPhones only allow speech right after a tap
    const ready = window.speechSynthesis.getVoices();
    if (ready.length > 0) speak(ready);
    else void loadVoices().then(speak);
  };

  return { isSpeaking, problem, toggle, stop };
}
