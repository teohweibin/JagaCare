import { FileWarning, PhoneCall, TrendingUp, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Language } from '../types';
import { LAYOUT_COPY } from '../i18n/layout';
import type { ScamAlert } from '../i18n/layout';
import { PRACTICE_COPY } from '../i18n/practice';
import { getPracticeScores } from '../utils/practiceScores';

const ICONS: Record<ScamAlert['id'], LucideIcon> = {
  police: PhoneCall,
  family: Users,
  apk: FileWarning,
  invest: TrendingUp,
};

export function AlertsScreen({ language, onOpenPractice }: { language: Language; onOpenPractice: () => void }) {
  const l = LAYOUT_COPY[language];
  const p = PRACTICE_COPY[language];
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-[27px] font-extrabold leading-[35px] text-[#18181B]">{l.alertsTitle}</h2>
        <p className="mt-1 text-[20px] leading-[29px] text-[#52525B]">{l.alertsText}</p>
      </div>

      <section
        aria-labelledby="practice-heading"
        className="rounded-[26px] bg-[#EFEAFC] border-2 border-[#18181B] p-5"
      >
        <h3 id="practice-heading" className="text-[24px] font-extrabold leading-[32px] text-[#18181B]">{p.homeTitle}</h3>
        <p className="mt-1.5 text-[20px] leading-[29px] text-[#18181B]">{p.homeText}</p>
        <button
          type="button"
          onClick={onOpenPractice}
          className="mt-4 w-full min-h-[60px] px-6 py-3 rounded-full bg-[#8257E5] border-2 border-[#18181B] text-[22px] font-extrabold text-[#FFFFFF] cursor-pointer hover:bg-[#7446dd] active:scale-[0.99] transition-transform"
        >
          {getPracticeScores().length > 0 ? p.homeAgain : p.homeButton}
        </button>
      </section>

      <ul className="space-y-3.5">
        {l.alertItems.map(({ id, title, advice }) => {
          const Icon = ICONS[id];
          return (
            <li key={id} className="rounded-[24px] bg-[#FFFFFF] border-2 border-[#18181B] p-4 flex items-start gap-3.5">
              <span className="w-12 h-12 rounded-full bg-[#FEF2F2] border-2 border-[#DC2626] flex items-center justify-center shrink-0">
                <Icon aria-hidden="true" className="w-6 h-6 text-[#DC2626]" strokeWidth={2.4} />
              </span>
              <div className="min-w-0">
                <h3 className="text-[22px] font-extrabold leading-[29px] text-[#18181B]">{title}</h3>
                <p className="mt-1 text-[20px] leading-[29px] text-[#18181B]">{advice}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
