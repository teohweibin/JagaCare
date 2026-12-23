import { useEffect, useRef, useState } from 'react';
import { Check, ShieldAlert, X } from 'lucide-react';
import type { Language } from '../types';
import { PRACTICE_COPY, PRACTICE_SETS } from '../i18n/practice';
import { SESSION_COPY } from '../i18n/session';
import { countUse, startSession } from '../utils/usageCounts';
import { getPracticeScores, savePracticeScore } from '../utils/practiceScores';

const BIG_BUTTON =
  'w-full min-h-[64px] px-6 py-3 rounded-full border-2 border-[#1F2933] flex items-center justify-center gap-3 text-[22px] font-extrabold leading-[29px] text-center cursor-pointer active:scale-[0.99] transition-transform';

/** "Spot the Scam": five practice messages, then the senior passes their own advice to family. */
export function PracticeScreen({ language, onSessionDone }: {
  language: Language;
  /** Set only at a community session: the score goes to the helper, then the app opens. */
  onSessionDone?: () => void;
}) {
  const t = PRACTICE_COPY[language];
  const [pastScores, setPastScores] = useState(getPracticeScores);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [advice, setAdvice] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const questions = PRACTICE_SETS[pastScores.length % PRACTICE_SETS.length];
  const total = questions.length;
  const finished = index >= total;
  const score = answers.filter((answer, i) => answer === questions[i].isScam).length;

  useEffect(() => {
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [index]);

  if (finished && onSessionDone) {
    const s = SESSION_COPY[language];
    const locale = language === 'zh' ? 'zh-CN' : language === 'ms' ? 'ms-MY' : 'en-MY';
    const day = new Date().toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
    return (
      <div className="flex flex-col gap-5">
        <section className="rounded-[26px] bg-[#ECFDF3] border-2 border-[#1F2933] p-6 text-center">
          <h2 ref={headingRef} tabIndex={-1} className="text-[28px] font-extrabold leading-[36px] text-[#14532D] outline-none">
            {t.resultTitle}
          </h2>
          <p className="mt-2 text-[48px] font-extrabold leading-[56px] text-[#1F2933] tabular-nums">
            {score}/{total}
          </p>
        </section>
        <section className="rounded-[26px] bg-[#E8F0F8] border-2 border-[#1F2933] p-6">
          <h3 className="text-[24px] font-extrabold leading-[32px] text-[#1F2933]">{s.sendTitle}</h3>
          <p className="mt-2 text-[20px] leading-[29px] text-[#1F2933]">{s.sendText}</p>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(s.message(score, total, day))}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BIG_BUTTON} mt-4 bg-[#24588F] text-[#FFFFFF] hover:bg-[#1B4672]`}
          >
            {s.send}
          </a>
        </section>
        <button type="button" onClick={onSessionDone} className={`${BIG_BUTTON} bg-[#FFFFFF] text-[#1F2933] hover:bg-[#F7F6F3]`}>
          {s.open}
        </button>
      </div>
    );
  }

  if (finished) {
    const text = advice ?? t.adviceStart;
    const shareUrl = `https://wa.me/?text=${encodeURIComponent(
      t.shareMessage(score, total, text.trim() || t.adviceStart)
    )}`;
    const scores = [
      ...(pastScores.length > 0 ? [{ label: t.firstTry, value: pastScores[0] }] : []),
      { label: t.today, value: score },
    ];
    return (
      <div className="flex flex-col gap-6">
        <section className="rounded-[26px] bg-[#ECFDF3] border-2 border-[#1F2933] p-6 text-center">
          <h2 ref={headingRef} tabIndex={-1} className="text-[28px] font-extrabold leading-[36px] text-[#14532D] outline-none">
            {t.resultTitle}
          </h2>
          <div className="mt-4 flex justify-center gap-4">
            {scores.map(({ label, value }) => (
              <div key={label} className="flex-1 max-w-[180px] rounded-[20px] bg-[#FFFFFF] border-2 border-[#1F2933] px-3 py-4">
                <p className="text-[19px] font-bold text-[#52525B]">{label}</p>
                <p className="mt-1 text-[36px] font-extrabold leading-[42px] text-[#1F2933] tabular-nums">
                  {value}/{total}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[26px] bg-[#E8F0F8] border-2 border-[#1F2933] p-6">
          <h3 className="text-[24px] font-extrabold leading-[32px] text-[#1F2933]">{t.teachTitle}</h3>
          <p className="mt-2 text-[20px] leading-[29px] text-[#1F2933]">{t.teachText}</p>
          <label htmlFor="practice-advice" className="mt-4 block text-[19px] font-bold text-[#1F2933]">
            {t.adviceLabel}
          </label>
          <textarea
            id="practice-advice"
            rows={3}
            maxLength={300}
            value={text}
            onChange={(e) => setAdvice(e.target.value)}
            className="mt-2 w-full rounded-[18px] bg-[#FFFFFF] border-2 border-[#1F2933] px-4 py-3 text-[21px] leading-[30px] text-[#1F2933]"
          />
          <a
            href={shareUrl}
            onClick={() => countUse('adviceShares')}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BIG_BUTTON} mt-4 bg-[#24588F] text-[#FFFFFF] hover:bg-[#1B4672]`}
          >
            {t.shareButton}
          </a>
        </section>

        <button
          type="button"
          onClick={() => {
            setPastScores(getPracticeScores());
            setAnswers([]);
            setIndex(0);
          }}
          className={`${BIG_BUTTON} bg-[#FFFFFF] text-[#1F2933] hover:bg-[#F7F6F3]`}
        >
          {t.again}
        </button>
      </div>
    );
  }

  const question = questions[index];
  const answered = answers.length > index;
  const correct = answered && answers[index] === question.isScam;

  const handleNext = () => {
    if (index === total - 1) {
      savePracticeScore(score);
      if (onSessionDone) startSession();
    }
    setIndex(index + 1);
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 ref={headingRef} tabIndex={-1} className="text-[27px] font-extrabold leading-[35px] text-[#1F2933] outline-none">
          {t.title}
        </h2>
        <p className="mt-1 text-[20px] font-semibold text-[#52525B]">{t.progress(index + 1, total)}</p>
      </div>

      <section className="rounded-[26px] bg-[#E8F0F8] border-2 border-[#1F2933] p-5">
        <p className="text-[19px] font-bold text-[#52525B]">{question.sender[language]}</p>
        <p className="mt-2 rounded-[20px] rounded-tl-[6px] bg-[#FFFFFF] border-2 border-[#1F2933] px-4 py-3.5 text-[22px] font-semibold leading-[32px] text-[#1F2933] break-words">
          {question.message[language]}
        </p>
      </section>

      {!answered && (
        <div className="space-y-3">
          <p className="text-[23px] font-extrabold text-[#1F2933] text-center">{t.question}</p>
          <button
            type="button"
            onClick={() => setAnswers([...answers, true])}
            className={`${BIG_BUTTON} bg-[#C62828] text-[#FFFFFF] hover:bg-[#A61E1E]`}
          >
            <ShieldAlert aria-hidden="true" className="w-7 h-7 shrink-0" strokeWidth={2.4} />
            {t.scamButton}
          </button>
          <button
            type="button"
            onClick={() => setAnswers([...answers, false])}
            className={`${BIG_BUTTON} bg-[#24588F] text-[#FFFFFF] hover:bg-[#1B4672]`}
          >
            <Check aria-hidden="true" className="w-7 h-7 shrink-0" strokeWidth={3} />
            {t.okButton}
          </button>
        </div>
      )}

      <div role="status">
        {answered && (
          <section
            className={`rounded-[26px] border-2 border-[#1F2933] p-5 ${correct ? 'bg-[#ECFDF3]' : 'bg-[#FFFBEB]'}`}
          >
            <p className="flex items-center gap-3 text-[24px] font-extrabold leading-[32px] text-[#1F2933]">
              <span className={`w-10 h-10 rounded-full border-2 border-[#1F2933] flex items-center justify-center shrink-0 ${correct ? 'bg-[#15803D] text-[#FFFFFF]' : 'bg-[#F6C344]'}`}>
                {correct ? (
                  <Check aria-hidden="true" className="w-6 h-6" strokeWidth={3} />
                ) : (
                  <X aria-hidden="true" className="w-6 h-6" strokeWidth={3} />
                )}
              </span>
              {correct ? t.right : t.wrong}
            </p>
            <p className="mt-3 text-[22px] leading-[32px] text-[#1F2933]">
              <strong>{question.isScam ? t.isScam : t.isOk}</strong> {question.why[language]}
            </p>
          </section>
        )}
      </div>

      {answered && (
        <button
          type="button"
          onClick={handleNext}
          className={`${BIG_BUTTON} bg-[#24588F] text-[#FFFFFF] hover:bg-[#1B4672]`}
        >
          {index === total - 1 ? t.finish : t.next}
        </button>
      )}
    </div>
  );
}
