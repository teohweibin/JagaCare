import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Ban, Banknote, Clock, IdCard, Landmark, Lock, NotebookPen, ReceiptText, Square, UserRound, Volume2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { EmergencyScenario, Language } from '../types';
import { BANK_CALL, type BankCallText } from '../i18n/bankCall';
import { Badge } from './RescuePictures';
import { useReadAloud } from '../hooks/useReadAloud';

// Same order as the lists in bankCall.ts
const READY_ICONS: Record<EmergencyScenario, LucideIcon[]> = {
  money: [IdCard, Landmark, Banknote, ReceiptText],
  apk: [IdCard, Landmark, Clock],
  otp: [IdCard, Landmark, Clock],
};
const ASK_ICONS = [Lock, Banknote, NotebookPen];

const HEADING = 'text-[21px] font-extrabold leading-[29px] text-[#1F2933]';

function NeverItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="text-center">
      <span
        aria-hidden="true"
        className="relative mr-2 h-[66px] rounded-[14px] bg-[#FFFFFF] border-2 border-[#1F2933] flex items-center justify-center pb-3 pr-3 text-[20px] font-extrabold text-[#1F2933] tabular-nums select-none"
      >
        {children}
        <Badge kind="no" />
      </span>
      <span className="mt-2 block text-[18px] font-bold leading-[24px] text-[#7F1D1D]">{label}</span>
    </li>
  );
}

/** Where to find the other person's name and account on a transfer receipt. */
function ReceiptPicture({ text }: { text: BankCallText['receipt'] }) {
  return (
    <div aria-hidden="true" className="mt-3 rounded-[18px] bg-[#F7F6F3] border-[1.8px] border-[#1F2933] p-4 select-none">
      <div className="mx-auto max-w-[260px] rounded-[10px] bg-[#FFFFFF] border-2 border-[#1F2933] px-4 py-3 text-[17px] leading-[26px] text-[#1F2933]">
        <p className="text-center font-extrabold">{text.title}</p>
        <p className="mt-1 text-center text-[20px] font-extrabold tabular-nums">RM 2,000.00</p>
        <div className="mt-2 -mx-2 rounded-[14px] border-[3px] border-[#C62828] px-2 py-1 font-bold">
          <p className="flex justify-between gap-2"><span>{text.name}</span><span>XXXXXX</span></p>
          <p className="flex justify-between gap-2 tabular-nums"><span>{text.account}</span><span>1234 5678 90</span></p>
        </div>
      </div>
    </div>
  );
}

/** The words to say once the bank answers, matched to what happened. */
export function BankCallScript({ language, scenario }: { language: Language; scenario: EmergencyScenario }) {
  const t = BANK_CALL[language];
  const { isSpeaking, problem, toggle, stop } = useReadAloud(language);

  // Stop the old words when the situation changes
  useEffect(() => stop(), [scenario, stop]);

  const handleListen = () =>
    toggle(
      [t.sayTitle, ...t.say[scenario], t.neverTitle, ...Object.values(t.neverItems), t.neverNote, t.readyTitle, ...t.ready[scenario], t.askTitle, ...t.ask].join('. ')
    );

  return (
    <>
      <h3 className="text-[24px] font-extrabold leading-[32px] text-[#1F2933]">{t.title}</h3>
      <p className="mt-1 text-[19px] leading-[28px] text-[#52525B]">{t.speakerTip}</p>

      <h4 className={`mt-4 ${HEADING}`}>{t.sayTitle}</h4>
      <div className="mt-2 flex items-end gap-2.5">
        <span aria-hidden="true" className="w-12 h-12 shrink-0 rounded-full bg-[#24588F] border-2 border-[#1F2933] flex items-center justify-center">
          <UserRound className="w-7 h-7 text-[#FFFFFF]" strokeWidth={2.4} />
        </span>
        <div className="min-w-0 flex-1 rounded-[22px] rounded-bl-[4px] bg-[#E8F0F8] border-2 border-[#1F2933] px-4 py-3">
          {t.say[scenario].map((line, i) => (
            <p key={line} className={`text-[23px] font-extrabold leading-[33px] text-[#1F2933] ${i > 0 ? 'mt-1.5' : ''}`}>
              {line}
            </p>
          ))}
        </div>
      </div>
      {t.malayTitle && (
        <div className="mt-3 rounded-[18px] bg-[#F7F6F3] border-[1.8px] border-[#1F2933] px-4 py-3">
          <p className="text-[19px] font-bold leading-[27px] text-[#1B4672]">{t.malayTitle}</p>
          <p lang="ms" className="mt-1 text-[20px] font-semibold leading-[30px] text-[#1F2933]">
            {BANK_CALL.ms.say[scenario].join(' ')}
          </p>
        </div>
      )}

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
        <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-4">
          <NeverItem label={t.neverItems.password}>
            ••••••
          </NeverItem>
          <NeverItem label={t.neverItems.pin}>
            <span className="tracking-[0.3em]">1234</span>
          </NeverItem>
          <NeverItem label={t.neverItems.code}>482 913</NeverItem>
          <NeverItem label={t.neverItems.cvv}>
            <span className="absolute inset-x-0 top-2 h-3.5 bg-[#1F2933]" />
            <span className="absolute left-3 bottom-1.5 rounded-full border-[3px] border-[#C62828] px-2 text-[18px] leading-[24px]">123</span>
          </NeverItem>
        </ul>
        <p className="mt-3 text-[20px] leading-[29px] font-semibold text-[#7F1D1D]">{t.neverNote}</p>
      </div>

      {[
        { title: t.readyTitle, items: t.ready[scenario], icons: READY_ICONS[scenario], receipt: scenario === 'money' },
        { title: t.askTitle, items: t.ask, icons: ASK_ICONS, receipt: false },
      ].map(({ title, items, icons, receipt }) => (
        <div key={title} className="mt-5">
          <h4 className={HEADING}>{title}</h4>
          <ul className="mt-2.5 space-y-2.5">
            {items.map((item, i) => {
              const Icon = icons[i];
              return (
                <li key={item} className="flex items-center gap-3 text-[20px] font-medium leading-[28px] text-[#1F2933]">
                  <span aria-hidden="true" className="w-[52px] h-[52px] shrink-0 rounded-[16px] bg-[#E8F0F8] border-[1.8px] border-[#1F2933] flex items-center justify-center text-[#24588F]">
                    <Icon className="w-7 h-7" strokeWidth={2.3} />
                  </span>
                  <span className="min-w-0">{item}</span>
                </li>
              );
            })}
          </ul>
          {receipt && <ReceiptPicture text={t.receipt} />}
        </div>
      ))}
    </>
  );
}
