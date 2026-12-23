import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Language } from '../types';
import { USAGE_COPY } from '../i18n/usage';
import { TRANSLATIONS } from '../i18n/translations';
import { getPracticeScores } from '../utils/practiceScores';
import { getSessionDay } from '../utils/session';
import { getUsageCounts, resetUsageCounts } from '../utils/usageCounts';
import type { ScamTrendKey } from '../utils/scamTrends';

const BUTTON =
  'w-full min-h-[58px] px-5 py-3 rounded-full border-2 border-[#1F2933] flex items-center justify-center text-[21px] font-extrabold leading-[28px] text-center cursor-pointer active:scale-[0.99] transition-transform';

/** The pilot's numbers for this phone. Closed at first, so it stays out of the senior's way. */
export function UsageCard({ language }: { language: Language }) {
  const t = USAGE_COPY[language];
  const typeLabels = TRANSLATIONS[language].results.trends.categories;
  const [counts, setCounts] = useState(getUsageCounts);
  const [asking, setAsking] = useState(false);
  const scores = getPracticeScores();
  const { STOP, WAIT, SAFE } = counts.verdicts;
  const locale = language === 'zh' ? 'zh-CN' : language === 'ms' ? 'ms-MY' : 'en-MY';
  const score = (value: number | undefined) => (value === undefined ? t.notYet : `${value}/5`);
  const types = Object.entries(counts.types) as [ScamTrendKey, number][];

  const rows: [string, string][] = [
    [t.since, new Date(counts.since).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })],
    [t.checks, String(STOP + WAIT + SAFE)],
    ['STOP / WAIT / SAFE', `${STOP} / ${WAIT} / ${SAFE}`],
    [t.familyShares, String(counts.familyShares)],
    [t.adviceShares, String(counts.adviceShares)],
    [t.rescueOpens, String(counts.rescueOpens)],
    [t.firstScore, score(scores[0])],
    [t.lastScore, score(scores.length > 1 ? scores[scores.length - 1] : undefined)],
    ...(getSessionDay() ? [[t.sessionChecks, String(counts.sessionChecks)] as [string, string]] : []),
  ];
  const typeRows = types.map(([key, n]): [string, string] => [typeLabels[key], String(n)]);
  const message = [`JagaCare: ${t.title}`, ...[...rows, ...typeRows].map(([label, value]) => `${label}: ${value}`)].join('\n');

  const renderRow = ([label, value]: [string, string]) => (
    <div key={label} className="flex items-baseline justify-between gap-4 border-b border-[#D5D2CA] py-2.5">
      <dt className="text-[19px] leading-[27px] text-[#1F2933]">{label}</dt>
      <dd className="shrink-0 text-[21px] font-extrabold leading-[27px] text-[#1F2933] tabular-nums">{value}</dd>
    </div>
  );

  return (
    <section className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#1F2933] p-5">
      <h3 className="text-[22px] font-extrabold leading-[30px] text-[#1F2933]">{t.title}</h3>
      <p className="mt-1.5 text-[19px] leading-[28px] text-[#52525B]">{t.text}</p>
      <details className="group mt-3">
        <summary className={`${BUTTON} list-none [&::-webkit-details-marker]:hidden gap-2 bg-[#E8F0F8] text-[#1F2933] hover:bg-[#D8E5F2]`}>
          {t.open}
          <ChevronDown aria-hidden="true" className="w-6 h-6 shrink-0 group-open:rotate-180" strokeWidth={2.6} />
        </summary>
        <dl className="mt-3">{rows.map(renderRow)}</dl>
        {typeRows.length > 0 && (
          <>
            <h4 className="mt-5 text-[20px] font-extrabold leading-[28px] text-[#1F2933]">{t.types}</h4>
            <dl>{typeRows.map(renderRow)}</dl>
          </>
        )}
        <a
          href={`https://wa.me/?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BUTTON} mt-5 bg-[#24588F] text-[#FFFFFF] hover:bg-[#1B4672]`}
        >
          {t.send}
        </a>
        {asking ? (
          <div role="alertdialog" aria-label={t.reset} className="mt-3 rounded-[20px] bg-[#FEF2F2] border-2 border-[#C62828] p-4">
            <p className="text-[20px] font-semibold leading-[28px] text-[#7F1D1D]">{t.resetAsk}</p>
            <div className="mt-3 space-y-2.5">
              <button type="button" onClick={() => setAsking(false)} className={`${BUTTON} bg-[#FFFFFF] text-[#1F2933]`}>
                {t.resetNo}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetUsageCounts();
                  setCounts(getUsageCounts());
                  setAsking(false);
                }}
                className={`${BUTTON} bg-[#C62828] text-[#FFFFFF] hover:bg-[#A61E1E]`}
              >
                {t.resetYes}
              </button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setAsking(true)} className={`${BUTTON} mt-3 bg-[#FFFFFF] text-[#1F2933] hover:bg-[#ECEAE4]`}>
            {t.reset}
          </button>
        )}
      </details>
    </section>
  );
}
