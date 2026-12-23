import { Bell, House, UserRound } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Language, Screen } from '../types';
import { LAYOUT_COPY } from '../i18n/layout';

interface BottomNavProps {
  screen: Screen;
  language: Language;
  hasNewAlerts: boolean;
  onNavigate: (screen: 'home' | 'me' | 'alerts') => void;
}

export function BottomNav({ screen, language, hasNewAlerts, onNavigate }: BottomNavProps) {
  const l = LAYOUT_COPY[language];

  const side = (target: 'me' | 'alerts', Icon: LucideIcon, label: string, dot: boolean) => {
    const active = screen === target;
    return (
      <button
        type="button"
        onClick={() => onNavigate(target)}
        aria-current={active ? 'page' : undefined}
        className={`flex-1 min-h-[64px] rounded-full flex flex-col items-center justify-center text-[18px] font-extrabold leading-[22px] cursor-pointer ${
          active ? 'bg-[#E8F0F8] text-[#24588F]' : 'text-[#1F2933]'
        }`}
      >
        <span className="relative">
          <Icon aria-hidden="true" className="w-7 h-7" strokeWidth={2.3} />
          {dot && (
            <span className="absolute -top-0.5 -right-1 w-3.5 h-3.5 rounded-full bg-[#C62828] border-2 border-[#FFFFFF]">
              <span className="sr-only">{l.newAlerts}</span>
            </span>
          )}
        </span>
        {label}
      </button>
    );
  };

  return (
    <nav
      aria-label={l.navLabel}
      className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-[440px] rounded-full bg-[#FFFFFF] border-2 border-[#1F2933] px-1.5 py-1 flex items-center shadow-[0_4px_16px_rgba(24,24,27,0.18)]">
        {side('me', UserRound, l.me, false)}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-current={screen === 'home' ? 'page' : undefined}
          className={`-mt-7 mx-2 w-[88px] h-[88px] rounded-full border-2 border-[#1F2933] flex flex-col items-center justify-center shrink-0 text-[18px] font-extrabold leading-[22px] cursor-pointer active:scale-[0.97] transition-transform ${
            screen === 'home' ? 'bg-[#24588F] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#1F2933]'
          }`}
        >
          <House aria-hidden="true" className="w-8 h-8" strokeWidth={2.4} />
          {l.home}
        </button>
        {side('alerts', Bell, l.alerts, hasNewAlerts)}
      </div>
    </nav>
  );
}
