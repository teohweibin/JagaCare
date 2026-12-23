import { useRef, useState } from 'react';
import { ArrowDown, Lightbulb, MessageCircle, PhoneCall, Share2, ShieldAlert } from 'lucide-react';
import type {
  EmergencyScenario,
  Language,
  TrustedFamilyContact,
} from '../types';
import { BANK_HOTLINES, TRANSLATIONS } from '../i18n/translations';
import { BANK_CALL } from '../i18n/bankCall';
import { RESCUE_PICTURES } from '../i18n/rescuePictures';
import { RescueStepPicture, ScenarioIcon } from './RescuePictures';
import { BankCallScript } from './BankCallScript';
import { buildHijackWarningUrl } from '../utils/formatters';
import { countUse } from '../utils/usageCounts';
import { triggerExternalUrl } from './ResultsScreen';

interface EmergencyScreenProps {
  language: Language;
  familyContact: TrustedFamilyContact | null;
  onRequestFamilyContact: () => void;
}

const STEP_BUTTON =
  'mt-3 w-full min-h-[60px] px-5 py-3 rounded-full border-2 border-[#1F2933] flex items-center justify-center gap-2.5 text-[21px] font-extrabold leading-[28px] text-center cursor-pointer active:scale-[0.99] transition-transform';

const SCENARIO_ORDER: EmergencyScenario[] = ['money', 'apk', 'otp'];

export function EmergencyScreen({
  language,
  familyContact,
  onRequestFamilyContact,
}: EmergencyScreenProps) {
  const t = TRANSLATIONS[language].emergency;
  const [scenario, setScenario] = useState<EmergencyScenario>('money');

  const banksRef = useRef<HTMLElement>(null);
  const scriptRef = useRef<HTMLElement>(null);

  const activeScenario = t.scenarios[scenario];

  const handleWarnFamily = () => {
    if (!familyContact || !familyContact.phone.trim()) {
      onRequestFamilyContact();
      return;
    }
    countUse('familyShares');
    const url = buildHijackWarningUrl(familyContact.phone, language);
    triggerExternalUrl(url);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Red Alert Card */}
      <section className="rounded-[26px] bg-[#FEF2F2] border-2 border-[#C62828] p-6">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#C62828] border-2 border-[#1F2933] flex items-center justify-center shrink-0">
            <ShieldAlert className="w-7 h-7 text-[#FFFFFF]" strokeWidth={2.4} />
          </div>
          <div>
            <h2 className="text-[26px] font-extrabold leading-[34px] text-[#7F1D1D]">
              {t.alertTitle}
            </h2>
            <p className="mt-1 text-[20px] leading-[29px] font-medium text-[#7F1D1D]">
              {t.alertSub}
            </p>
          </div>
        </div>
      </section>

      {/* 3 Pill Scenario Selector Tabs */}
      <div>
      <h3 id="scenario-question" className="mb-3 text-[24px] font-extrabold leading-[32px] text-[#1F2933]">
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
              className={`flex-1 min-h-[80px] px-3 py-2.5 rounded-[26px] flex items-center gap-4 text-left text-[21px] font-bold leading-[28px] cursor-pointer transition-colors active:scale-[0.98] ${
                isActive
                  ? 'bg-[#C62828] text-[#FFFFFF] border-2 border-[#1F2933]'
                  : 'bg-[#FFFFFF] text-[#C62828] border-2 border-[#C62828] hover:bg-[#FEF2F2]'
              }`}
            >
              <ScenarioIcon scenario={key} />
              <span className="min-w-0">{t.scenarios[key].tabLabel}</span>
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
            className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#1F2933] p-4"
          >
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-full bg-[#24588F] border-2 border-[#1F2933] flex items-center justify-center text-[22px] font-extrabold text-[#FFFFFF] shrink-0 tabular-nums">
                {idx + 1}
              </span>
              <p className="min-w-0 pt-1.5 text-[22px] font-extrabold leading-[31px] text-[#1F2933]">
                {step.todo}
              </p>
            </div>

            <RescueStepPicture scenario={scenario} step={idx} text={RESCUE_PICTURES[language]} />

            <div className="mt-3 rounded-[18px] bg-[#E8F0F8] px-4 py-3">
              <p className="flex items-center gap-2 text-[20px] font-extrabold leading-[28px] text-[#1B4672]">
                <Lightbulb aria-hidden="true" className="w-5 h-5 shrink-0" strokeWidth={2.5} />
                {t.whyLabel}
              </p>
              <p className="mt-0.5 text-[20px] leading-[30px] text-[#1F2933]">{step.why}</p>
            </div>

            {step.action === 'bank' && (
              <>
              <button
                type="button"
                onClick={() => scriptRef.current?.scrollIntoView({ block: 'start' })}
                className={`${STEP_BUTTON} bg-[#FFFFFF] text-[#24588F] hover:bg-[#E8F0F8]`}
              >
                <MessageCircle aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                {BANK_CALL[language].openCta}
              </button>
              <button
                type="button"
                onClick={() => banksRef.current?.scrollIntoView({ block: 'start' })}
                className={`${STEP_BUTTON} bg-[#24588F] text-[#FFFFFF] hover:bg-[#1B4672]`}
              >
                <ArrowDown aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                {t.showBanksCta}
              </button>
              </>
            )}

            {step.action === '997' && (
              <a href="tel:997" className={`${STEP_BUTTON} bg-[#C62828] text-[#FFFFFF] hover:bg-[#A61E1E]`}>
                <PhoneCall aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                {t.call997Cta}
              </a>
            )}

            {step.action === 'family' && (
              <>
                {familyContact && (
                  <a
                    href={`tel:${familyContact.phone.replace(/[^\d+]/g, '')}`}
                    className={`${STEP_BUTTON} bg-[#24588F] text-[#FFFFFF] hover:bg-[#1B4672]`}
                  >
                    <PhoneCall aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                    {t.callFamilyCta(familyContact.name)}
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleWarnFamily}
                  className={`${STEP_BUTTON} bg-[#24588F] text-[#FFFFFF] hover:bg-[#1B4672]`}
                >
                  <Share2 aria-hidden="true" className="w-6 h-6 shrink-0" strokeWidth={2.5} />
                  {t.warnFamilyCta}
                </button>
              </>
            )}
          </li>
        ))}
      </ol>

      {/* What to say once the bank answers */}
      <section ref={scriptRef} className="scroll-mt-3 rounded-[26px] bg-[#FFFFFF] border-2 border-[#1F2933] p-5">
        <BankCallScript language={language} scenario={scenario} />
      </section>

      {/* Official Malaysian Bank Hotlines Card */}
      <section ref={banksRef} className="scroll-mt-3 rounded-[26px] bg-[#FFFFFF] border-2 border-[#1F2933] p-6">
        <h3 className="text-[23px] font-extrabold leading-[31px] text-[#1F2933]">
          {t.bankHotlinesTitle}
        </h3>
        <p className="mt-1 text-[19px] leading-[27px] text-[#52525B]">
          {t.bankHotlinesSub}
        </p>

        <div className="mt-4 space-y-2.5">
          {BANK_HOTLINES.map((bank) => (
            <a
              key={bank.name}
              href={bank.telHref}
              className="w-full min-h-[60px] px-5 py-3 rounded-[22px] bg-[#E8F0F8] border-[1.8px] border-[#1F2933] flex items-center justify-between gap-3 hover:bg-[#D8E5F2] active:scale-[0.99] transition-transform"
            >
              <span className="min-w-0">
                <span className="block text-[20px] font-bold leading-[27px] text-[#1F2933]">
                  {bank.name}
                </span>
                <span className="block text-[23px] font-extrabold leading-[32px] text-[#24588F] tabular-nums">
                  {bank.displayPhone}
                </span>
                {bank.hours && (
                  <span className="block text-[18px] font-medium leading-[25px] text-[#3F3F46]">
                    {bank.hours === '24h' ? t.bankHours24 : t.bankHours(bank.hours.open, bank.hours.close)}
                  </span>
                )}
              </span>
              <span className="w-12 h-12 rounded-full bg-[#24588F] border-2 border-[#1F2933] flex items-center justify-center shrink-0">
                <PhoneCall aria-hidden="true" className="w-6 h-6 text-[#FFFFFF]" strokeWidth={2.4} />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
