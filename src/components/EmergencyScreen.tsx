import { useRef, useState } from 'react';
import { ArrowDown, Lightbulb, PhoneCall, Share2, ShieldAlert } from 'lucide-react';
import type {
  EmergencyScenario,
  Language,
  TrustedFamilyContact,
} from '../types';
import { BANK_HOTLINES, TRANSLATIONS } from '../i18n/translations';
import { buildHijackWarningUrl } from '../utils/formatters';
import { triggerExternalUrl } from './ResultsScreen';

interface EmergencyScreenProps {
  language: Language;
  familyContact: TrustedFamilyContact | null;
  onRequestFamilyContact: () => void;
}

const STEP_BUTTON =
  'mt-3 w-full min-h-[60px] px-5 py-3 rounded-full border-2 border-[#18181B] flex items-center justify-center gap-2.5 text-[19px] font-extrabold leading-[25px] text-center cursor-pointer active:scale-[0.99] transition-transform';

const SCENARIO_ORDER: EmergencyScenario[] = ['money', 'apk', 'otp'];

export function EmergencyScreen({
  language,
  familyContact,
  onRequestFamilyContact,
}: EmergencyScreenProps) {
  const t = TRANSLATIONS[language].emergency;
  const [scenario, setScenario] = useState<EmergencyScenario>('money');

  const banksRef = useRef<HTMLElement>(null);

  const activeScenario = t.scenarios[scenario];

  const handleWarnFamily = () => {
    if (!familyContact || !familyContact.phone.trim()) {
      onRequestFamilyContact();
      return;
    }
    const url = buildHijackWarningUrl(familyContact.phone, language);
    triggerExternalUrl(url);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Red Alert Card */}
      <section className="rounded-[26px] bg-[#FEF2F2] border-2 border-[#DC2626] p-6">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#DC2626] border-2 border-[#18181B] flex items-center justify-center shrink-0">
            <ShieldAlert className="w-7 h-7 text-[#FFFFFF]" strokeWidth={2.4} />
          </div>
          <div>
            <h2 className="text-[24px] font-extrabold leading-[31px] text-[#7F1D1D]">
              {t.alertTitle}
            </h2>
            <p className="mt-1 text-[18px] leading-[26px] font-medium text-[#7F1D1D]">
              {t.alertSub}
            </p>
          </div>
        </div>
      </section>

      {/* 3 Pill Scenario Selector Tabs */}
      <div>
      <h3 id="scenario-question" className="mb-3 text-[22px] font-extrabold leading-[29px] text-[#18181B]">
        {t.questionTitle}
      </h3>
      <div
        role="tablist"
        aria-labelledby="scenario-question"
        className="flex flex-col sm:flex-row gap-2.5"
      >
        {SCENARIO_ORDER.map((key) => {
          const isActive = scenario === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setScenario(key)}
              className={`flex-1 min-h-[58px] px-4 py-2.5 rounded-full text-[18px] font-bold leading-[24px] cursor-pointer transition-colors active:scale-[0.98] ${
                isActive
                  ? 'bg-[#DC2626] text-[#FFFFFF] border-2 border-[#18181B]'
                  : 'bg-[#FFFFFF] text-[#DC2626] border-2 border-[#DC2626] hover:bg-[#FEF2F2]'
              }`}
            >
              {t.scenarios[key].tabLabel}
            </button>
          );
        })}
      </div>
      </div>

      {/* Active Scenario Steps: what to do, then why */}
      <ol className="space-y-4">
        {activeScenario.steps.map((step, idx) => (
          <li
            key={`${scenario}-${idx}`}
            className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#18181B] p-4"
          >
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-full bg-[#5CE094] border-2 border-[#18181B] flex items-center justify-center text-[20px] font-extrabold text-[#18181B] shrink-0 tabular-nums">
                {idx + 1}
              </span>
              <p className="min-w-0 pt-1.5 text-[20px] font-extrabold leading-[28px] text-[#18181B]">
                {step.todo}
              </p>
            </div>

            <div className="mt-3 rounded-[18px] bg-[#FFF6DB] px-4 py-3">
              <p className="flex items-center gap-2 text-[18px] font-extrabold leading-[25px] text-[#78350F]">
                <Lightbulb aria-hidden="true" className="w-5 h-5 shrink-0" strokeWidth={2.5} />
                {t.whyLabel}
              </p>
              <p className="mt-0.5 text-[18px] leading-[27px] text-[#18181B]">{step.why}</p>
            </div>

            {step.action === 'bank' && (
              <button
                type="button"
                onClick={() => banksRef.current?.scrollIntoView({ block: 'start' })}
                className={`${STEP_BUTTON} bg-[#8257E5] text-[#FFFFFF] hover:bg-[#7446dd]`}
              >
                <ArrowDown aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                {t.showBanksCta}
              </button>
            )}

            {step.action === '997' && (
              <a href="tel:997" className={`${STEP_BUTTON} bg-[#DC2626] text-[#FFFFFF] hover:bg-[#b91c1c]`}>
                <PhoneCall aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                {t.call997Cta}
              </a>
            )}

            {step.action === 'family' && (
              <>
                {familyContact && (
                  <a
                    href={`tel:${familyContact.phone.replace(/[^\d+]/g, '')}`}
                    className={`${STEP_BUTTON} bg-[#5CE094] text-[#18181B] hover:bg-[#4cd386]`}
                  >
                    <PhoneCall aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                    {t.callFamilyCta(familyContact.name)}
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleWarnFamily}
                  className={`${STEP_BUTTON} bg-[#8257E5] text-[#FFFFFF] hover:bg-[#7446dd]`}
                >
                  <Share2 aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                  {t.warnFamilyCta}
                </button>
              </>
            )}
          </li>
        ))}
      </ol>

      {/* Official Malaysian Bank Hotlines Card */}
      <section ref={banksRef} className="scroll-mt-3 rounded-[26px] bg-[#FFFFFF] border-2 border-[#18181B] p-6">
        <h3 className="text-[21px] font-extrabold leading-[28px] text-[#18181B]">
          {t.bankHotlinesTitle}
        </h3>
        <p className="mt-1 text-[17px] leading-[24px] text-[#52525B]">
          {t.bankHotlinesSub}
        </p>

        <div className="mt-4 space-y-2.5">
          {BANK_HOTLINES.map((bank) => (
            <a
              key={bank.name}
              href={bank.telHref}
              className="w-full min-h-[60px] px-5 py-3 rounded-[22px] bg-[#EFEAFC] border-[1.8px] border-[#18181B] flex items-center justify-between gap-3 hover:bg-[#e1d7f9] active:scale-[0.99] transition-transform"
            >
              <span className="min-w-0">
                <span className="block text-[18px] font-bold leading-[24px] text-[#18181B]">
                  {bank.name}
                </span>
                <span className="block text-[21px] font-extrabold leading-[29px] text-[#6D3FD6] tabular-nums">
                  {bank.displayPhone}
                </span>
                {bank.hours && (
                  <span className="block text-[16px] font-medium leading-[22px] text-[#3F3F46]">
                    {bank.hours === '24h' ? t.bankHours24 : t.bankHours(bank.hours.open, bank.hours.close)}
                  </span>
                )}
              </span>
              <span className="w-12 h-12 rounded-full bg-[#5CE094] border-2 border-[#18181B] flex items-center justify-center shrink-0">
                <PhoneCall aria-hidden="true" className="w-6 h-6 text-[#18181B]" strokeWidth={2.4} />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
