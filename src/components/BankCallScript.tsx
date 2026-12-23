import { useEffect } from 'react';
import { Ban, Check, Square, Volume2 } from 'lucide-react';
import type { EmergencyScenario, Language } from '../types';
import { BANK_CALL } from '../i18n/bankCall';
import { useReadAloud } from '../hooks/useReadAloud';

const HEADING = 'text-[21px] font-extrabold leading-[29px] text-[#1F2933]';

/** The words to say once the bank answers, matched to what happened. */
export function BankCallScript({ language, scenario }: { language: Language; scenario: EmergencyScenario }) {
  const t = BANK_CALL[language];
  const { isSpeaking, problem, toggle, stop } = useReadAloud(language);

  // Stop the old words when the situation changes
  useEffect(() => stop(), [scenario, stop]);

  const handleListen = () =>
    toggle(
      [t.sayTitle, ...t.say[scenario], t.neverTitle, t.never, t.readyTitle, ...t.ready[scenario], t.askTitle, ...t.ask].join('. ')
    );

  return (
    <>
      <h3 className="text-[24px] font-extrabold leading-[32px] text-[#1F2933]">{t.title}</h3>
      <p className="mt-1 text-[19px] leading-[28px] text-[#52525B]">{t.speakerTip}</p>

      <div className="mt-4 rounded-[18px] bg-[#E8F0F8] border-2 border-[#24588F] px-4 py-3.5">
        <h4 className="text-[20px] font-extrabold leading-[28px] text-[#1B4672]">{t.sayTitle}</h4>
        {t.say[scenario].map((line) => (
          <p key={line} className="mt-1.5 text-[23px] font-extrabold leading-[33px] text-[#1F2933]">
            {line}
          </p>
        ))}
        {t.malayTitle && (
          <div className="mt-3 border-t-2 border-[#A9C3DD] pt-3">
            <p className="text-[19px] font-bold leading-[27px] text-[#1B4672]">{t.malayTitle}</p>
            <p lang="ms" className="mt-1 text-[20px] font-semibold leading-[30px] text-[#1F2933]">
              {BANK_CALL.ms.say[scenario].join(' ')}
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={handleListen}
        className="mt-3 w-full min-h-[56px] px-5 py-2.5 rounded-full bg-[#FFFFFF] border-2 border-[#1F2933] flex items-center justify-center gap-2.5 text-[20px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#E8F0F8] active:scale-[0.99] transition-transform"
      >
        {isSpeaking ? (
          <Square aria-hidden="true" className="w-5 h-5 fill-current shrink-0" />
        ) : (
          <Volume2 aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.4} />
        )}
        {isSpeaking ? t.stop : t.listen}
      </button>
      {problem && (
        <p role="alert" className="mt-2 text-[19px] font-semibold leading-[28px] text-[#7F1D1D]">{problem}</p>
      )}

      <div className="mt-4 rounded-[18px] bg-[#FEF2F2] border-2 border-[#C62828] px-4 py-3.5">
        <h4 className="flex items-center gap-2 text-[21px] font-extrabold leading-[29px] text-[#7F1D1D]">
          <Ban aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.6} />
          {t.neverTitle}
        </h4>
        <p className="mt-1 text-[20px] leading-[30px] font-semibold text-[#7F1D1D]">{t.never}</p>
      </div>

      {[
        { title: t.readyTitle, items: t.ready[scenario] },
        { title: t.askTitle, items: t.ask },
      ].map(({ title, items }) => (
        <div key={title} className="mt-5">
          <h4 className={HEADING}>{title}</h4>
          <ul className="mt-2 space-y-2">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[20px] leading-[29px] text-[#1F2933]">
                <Check aria-hidden="true" className="mt-1 w-5 h-5 shrink-0 text-[#24588F]" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
