import { AlertOctagon, AlertTriangle, Check, CheckCircle2, ChevronRight, History, Trash2, Users } from 'lucide-react';
import type { HistoryEntry, Language, TrustedFamilyContact, Verdict } from '../types';
import { LANGUAGE_OPTIONS, LAYOUT_COPY } from '../i18n/layout';
import { TRANSLATIONS } from '../i18n/translations';
import { UsageCard } from './UsageCard';

interface MeScreenProps {
  language: Language;
  familyContact: TrustedFamilyContact | null;
  history: HistoryEntry[];
  onOpenFamilyModal: () => void;
  onSelectLanguage: (language: Language) => void;
  onSelectHistory: (entry: HistoryEntry) => void;
  onClearHistory: () => void;
}

const HISTORY_BADGE_STYLE: Record<Verdict, { bg: string; text: string }> = {
  STOP: { bg: '#C62828', text: '#FFFFFF' },
  WAIT: { bg: '#B45309', text: '#FFFFFF' },
  SAFE: { bg: '#15803D', text: '#FFFFFF' },
};

function formatCheckTime(timestamp: number, language: Language): string {
  const locale = language === 'zh' ? 'zh-CN' : language === 'ms' ? 'ms-MY' : 'en-MY';
  try {
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(timestamp));
  } catch {
    return new Date(timestamp).toLocaleDateString();
  }
}

export function MeScreen({
  language,
  familyContact,
  history,
  onOpenFamilyModal,
  onSelectLanguage,
  onSelectHistory,
  onClearHistory,
}: MeScreenProps) {
  const t = TRANSLATIONS[language];
  const l = LAYOUT_COPY[language];
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-[27px] font-extrabold leading-[35px] text-[#1F2933]">{l.meTitle}</h2>

      <section className="rounded-[26px] bg-[#E8F0F8] border-2 border-[#1F2933] p-5">
        <h3 className="flex items-center gap-2.5 text-[22px] font-extrabold leading-[30px] text-[#1F2933]">
          <Users aria-hidden="true" className="w-7 h-7 text-[#24588F] shrink-0" strokeWidth={2.3} />
          {l.familyTitle}
        </h3>
        {familyContact ? (
          <p className="mt-2 text-[24px] font-extrabold leading-[33px] text-[#1F2933] break-words">
            {familyContact.name}
            <span className="block text-[21px] font-semibold tabular-nums">{familyContact.phone}</span>
          </p>
        ) : (
          <p className="mt-2 text-[20px] leading-[29px] text-[#1F2933]">{l.familyEmpty}</p>
        )}
        <button
          type="button"
          onClick={onOpenFamilyModal}
          className="mt-4 w-full min-h-[58px] px-6 py-3 rounded-full bg-[#24588F] border-2 border-[#1F2933] text-[21px] font-extrabold text-[#FFFFFF] cursor-pointer hover:bg-[#1B4672] active:scale-[0.99] transition-transform"
        >
          {familyContact ? l.familyChange : l.familyAdd}
        </button>
      </section>

      <section className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#1F2933] p-5">
        <h3 className="text-[22px] font-extrabold leading-[30px] text-[#1F2933]">{l.language}</h3>
        <div className="mt-3 space-y-2.5">
          {LANGUAGE_OPTIONS.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              onClick={() => onSelectLanguage(code)}
              aria-pressed={language === code}
              className={`w-full min-h-[54px] px-5 rounded-full border-2 border-[#1F2933] flex items-center justify-between text-[21px] font-bold cursor-pointer ${
                language === code ? 'bg-[#24588F] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#1F2933] hover:bg-[#E8F0F8]'
              }`}
            >
              {label}
              {language === code && <Check aria-hidden="true" className="w-6 h-6" strokeWidth={3} />}
            </button>
          ))}
        </div>
      </section>

      {/* Recent checks (last 5) */}
      <section
        aria-labelledby="recent-checks-heading"
        className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#1F2933] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-full bg-[#E8F0F8] border-[1.8px] border-[#1F2933] flex items-center justify-center shrink-0">
              <History className="w-5 h-5 text-[#24588F]" strokeWidth={2.4} />
            </span>
            <h2
              id="recent-checks-heading"
              className="text-[22px] font-extrabold leading-[31px] text-[#1F2933]"
            >
              {t.home.recentChecksTitle}
            </h2>
          </div>

          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="min-h-[44px] px-4 py-1.5 rounded-full bg-[#F7F6F3] border-[1.8px] border-[#1F2933] inline-flex items-center gap-1.5 text-[18px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#FEF2F2] active:scale-[0.98] transition-transform"
            >
              <Trash2 className="w-4 h-4 shrink-0" strokeWidth={2.3} />
              <span>{t.home.recentChecksClear}</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="mt-3 text-[20px] leading-[29px] text-[#52525B]">
            {t.home.recentChecksEmpty}
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {history.slice(0, 5).map((entry) => {
              const badge = HISTORY_BADGE_STYLE[entry.result.verdict];
              const VerdictIcon =
                entry.result.verdict === 'STOP'
                  ? AlertOctagon
                  : entry.result.verdict === 'WAIT'
                  ? AlertTriangle
                  : CheckCircle2;

              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => onSelectHistory(entry)}
                    className="w-full min-h-[76px] rounded-[20px] border-[1.8px] border-[#1F2933] bg-[#F7F6F3] hover:bg-[#E8F0F8] p-4 flex items-center justify-between gap-3 text-left cursor-pointer active:scale-[0.99] transition-transform"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border-[1.5px] border-[#1F2933] text-[16px] font-extrabold shrink-0"
                          style={{ backgroundColor: badge.bg, color: badge.text }}
                        >
                          <VerdictIcon className="w-3.5 h-3.5 shrink-0" strokeWidth={2.6} />
                          <span>{t.home.verdictLabels[entry.result.verdict]}</span>
                        </span>

                        <span className="text-[17px] font-semibold text-[#52525B] tabular-nums">
                          {t.home.inputTypeLabels[entry.inputType]} ·{' '}
                          {formatCheckTime(entry.checkedAt, language)}
                        </span>
                      </div>

                      <p className="mt-1.5 text-[20px] sm:text-[21px] font-extrabold leading-[28px] text-[#1F2933] line-clamp-2">
                        {entry.result.headline}
                      </p>

                      <p className="mt-0.5 text-[18px] leading-[25px] text-[#52525B] line-clamp-2">
                        {entry.inputPreview}
                      </p>
                    </div>

                    <ChevronRight
                      className="w-6 h-6 text-[#1F2933] shrink-0"
                      strokeWidth={2.5}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <UsageCard language={language} />
    </div>
  );
}
