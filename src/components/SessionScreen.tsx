import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import type { Language } from '../types';
import { LANGUAGE_OPTIONS } from '../i18n/layout';
import { SESSION_COPY } from '../i18n/session';
import { isOnHomeScreen } from '../utils/session';
import { PracticeScreen } from './PracticeScreen';

const BUTTON =
  'w-full min-h-[64px] px-6 py-3 rounded-full border-2 border-[#1F2933] text-[22px] font-extrabold leading-[29px] text-center cursor-pointer active:scale-[0.99] transition-transform';
const PRIMARY = `${BUTTON} bg-[#24588F] text-[#FFFFFF] hover:bg-[#1B4672]`;

/** What a senior sees first at a community session: Home Screen, then the first quiz, then the app. */
export function SessionScreen({ language, onSelectLanguage, onDone }: {
  language: Language;
  onSelectLanguage: (language: Language) => void;
  onDone: () => void;
}) {
  const t = SESSION_COPY[language];
  const [step, setStep] = useState<'add' | 'ready' | 'quiz'>(isOnHomeScreen() ? 'ready' : 'add');
  const steps = /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? t.addIphone : t.addAndroid;

  // Lets the new Home Screen icon open JagaCare as its own app, where its numbers are kept safer.
  useEffect(() => {
    const tags = ['apple-mobile-web-app-capable', 'mobile-web-app-capable'].map((name) => {
      const tag = document.createElement('meta');
      tag.name = name;
      tag.content = 'yes';
      document.head.append(tag);
      return tag;
    });
    return () => tags.forEach((tag) => tag.remove());
  }, []);

  if (step === 'quiz') {
    return <PracticeScreen language={language} onSessionDone={onDone} />;
  }

  return (
    <div className="flex flex-col gap-5">
      <h1 className="flex items-center gap-3 text-[28px] font-extrabold leading-[36px] text-[#1F2933]">
        <ShieldCheck aria-hidden="true" className="w-9 h-9 text-[#24588F] shrink-0" strokeWidth={2.3} />
        {t.welcome}
      </h1>
      <div role="group" aria-label="Language" className="grid grid-cols-3 gap-2">
        {LANGUAGE_OPTIONS.map(({ code, label }) => (
          <button
            key={code}
            type="button"
            aria-pressed={language === code}
            onClick={() => onSelectLanguage(code)}
            className={`min-h-[56px] px-2 rounded-[18px] border-2 border-[#1F2933] text-[18px] font-bold leading-[23px] cursor-pointer ${
              language === code ? 'bg-[#24588F] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#1F2933]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {step === 'add' ? (
        <>
          <section className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#1F2933] p-5">
            <h2 className="text-[24px] font-extrabold leading-[32px] text-[#1F2933]">{t.addTitle}</h2>
            <ol className="mt-4 space-y-4">
              {[...steps, t.addThen].map((text, i) => (
                <li key={text} className="flex gap-3 text-[21px] leading-[30px] text-[#1F2933]">
                  <span className="w-9 h-9 shrink-0 rounded-full bg-[#24588F] text-[#FFFFFF] font-extrabold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="min-w-0">{text}</span>
                </li>
              ))}
            </ol>
          </section>
          <button type="button" onClick={() => setStep('ready')} className={`${BUTTON} bg-[#FFFFFF] text-[#1F2933]`}>
            {t.continueHere}
          </button>
        </>
      ) : (
        <>
          <section className="rounded-[26px] bg-[#E8F0F8] border-2 border-[#1F2933] p-6">
            <h2 className="text-[26px] font-extrabold leading-[34px] text-[#1F2933]">{t.quizTitle}</h2>
            <p className="mt-2 text-[22px] leading-[32px] text-[#1F2933]">{t.quizText}</p>
          </section>
          <button type="button" onClick={() => setStep('quiz')} className={PRIMARY}>
            {t.start}
          </button>
          <button
            type="button"
            onClick={onDone}
            className="self-center min-h-[52px] px-5 text-[19px] font-bold text-[#1F2933] underline underline-offset-4 cursor-pointer"
          >
            {t.skip}
          </button>
        </>
      )}
    </div>
  );
}
