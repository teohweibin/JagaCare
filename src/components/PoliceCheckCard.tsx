import type { ReactNode } from 'react';
import { ChevronDown, ExternalLink, SearchX } from 'lucide-react';
import { PointingHand } from './PointingHand';
import { PORTAL_URLS } from '../i18n/translations';
import type { TranslationBundle } from '../i18n/translations';
import type { FlagTargetKind } from '../utils/localFlags';

interface PoliceCheckCardProps {
  kind: FlagTargetKind;
  /** The number as Semak Mule expects it: digits only, starting with 0 for phones. */
  value: string;
  isStop: boolean;
  text: TranslationBundle['results']['policeCheck'];
  onCopied: () => void;
}

// Copying must finish before the link opens a new tab, so use the synchronous command first.
function copyNow(value: string): boolean {
  const field = document.createElement('textarea');
  field.value = value;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    // The number is also shown on the card, so it can still be typed in.
  }
  field.remove();
  return copied;
}

function TapHand() {
  return (
    <PointingHand
      className="guide-tap absolute right-3 -bottom-5 w-11 h-11 text-[#1F2933] [filter:drop-shadow(0_0_1.5px_#fff)_drop-shadow(0_0_1.5px_#fff)]"
      strokeWidth={2}
    />
  );
}

function Step({ num, caption, children }: { num: number; caption: string; children: ReactNode }) {
  return (
    <li>
      <p className="flex items-center gap-3 text-[21px] font-bold leading-[29px] text-[#1F2933]">
        <span className="w-[34px] h-[34px] rounded-full bg-[#24588F] border-[1.8px] border-[#1F2933] flex items-center justify-center text-[19px] font-extrabold text-[#FFFFFF] shrink-0">
          {num}
        </span>
        <span>{caption}</span>
      </p>
      {/* Looks like the dark Semak Mule form, so people recognise it when it opens. */}
      <div
        aria-hidden="true"
        className="mt-2 rounded-[18px] bg-[#0B1A17] border-2 border-[#1F2933] px-4 pt-4 pb-7 select-none"
      >
        <div className="relative">{children}</div>
      </div>
    </li>
  );
}

/** Shown when the live lookup gave no police answer: how to check on the police site instead. */
export function PoliceCheckCard({ kind, value, isStop, text, onCopied }: PoliceCheckCardProps) {
  // Semak Mule opens in Malay with the bank account category already chosen,
  // so the pictures use its Malay labels and only phone checks need the first step.
  const steps = [
    ...(kind === 'phone'
      ? [
          {
            caption: text.chooseStep,
            picture: (
              <div className="rounded-[6px] bg-[#FFFFFF] h-12 px-4 flex items-center justify-between text-[20px] font-bold text-[#1F2933]">
                No Telefon
                <ChevronDown className="w-6 h-6 mr-14" strokeWidth={3} />
              </div>
            ),
          },
        ]
      : []),
    {
      caption: text.pasteStep,
      picture: (
        <div className="rounded-[6px] bg-[#FFFFFF] h-12 px-4 flex items-center text-[20px] font-bold text-[#1F2933] tabular-nums">
          {value}
        </div>
      ),
    },
    {
      caption: text.tapStep,
      picture: (
        <div className="rounded-[14px] bg-[#000000] border-2 border-[#7CC4A0] h-12 flex items-center justify-center text-[20px] font-bold text-[#7CC4A0]">
          SEMAK
        </div>
      ),
    },
  ];

  return (
    <section className="rounded-[26px] bg-[#FFFBEB] border-2 border-[#1F2933] p-5 sm:p-6">
      <div className="flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-full bg-[#F6C344] border-2 border-[#1F2933] flex items-center justify-center shrink-0">
          <SearchX aria-hidden="true" className="w-7 h-7 text-[#1F2933]" strokeWidth={2.5} />
        </div>
        <h3 className="text-[24px] font-extrabold leading-[32px] text-[#1F2933]">{text.title}</h3>
      </div>
      <p className="mt-3 text-[21px] font-bold leading-[30px] text-[#78350F]">
        {isStop ? text.stopNote : text.notSafeNote}
      </p>

      <p className="mt-5 text-[21px] font-extrabold leading-[30px] text-[#1F2933]">
        {text.howTitle}
      </p>
      <ol className="mt-3 space-y-4">
        {steps.map(({ caption, picture }, idx) => (
          <Step key={caption} num={idx + 1} caption={caption}>
            {picture}
            <TapHand />
          </Step>
        ))}
      </ol>

      <a
        href={PORTAL_URLS.semak_mule}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          if (copyNow(value)) onCopied();
        }}
        className="mt-6 w-full min-h-[72px] px-5 py-3.5 rounded-full bg-[#24588F] border-2 border-[#1F2933] flex items-center justify-center gap-3 text-[22px] font-extrabold leading-[29px] text-[#FFFFFF] text-center hover:bg-[#1B4672] active:scale-[0.99] transition-transform"
      >
        <span>{text.button}</span>
        <ExternalLink aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />
      </a>
      <p className="mt-2.5 text-[19px] leading-[27px] text-[#52525B] text-center">
        {text.copyNote}
      </p>

      <p className="mt-4 pt-4 border-t-[1.5px] border-[#1F2933]/15 text-[20px] font-bold leading-[29px] text-[#1F2933]">
        {text.resultNote}
      </p>
    </section>
  );
}
