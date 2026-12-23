import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, CircleQuestionMark, Languages, ShieldCheck, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Language, Screen } from '../types';
import { LANGUAGE_OPTIONS, LAYOUT_COPY } from '../i18n/layout';

interface HeaderProps {
  screen: Screen;
  language: Language;
  onBack: () => void;
  onSelectLanguage: (lang: Language) => void;
  onOpenFamilyModal: () => void;
  onOpenGuide: () => void;
}

export function Header({ screen, language, onBack, onSelectLanguage, onOpenFamilyModal, onOpenGuide }: HeaderProps) {
  const l = LAYOUT_COPY[language];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const close = (e: PointerEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !menuRef.current?.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [isMenuOpen]);

  // Each icon has a word under it: an icon alone is hard to guess.
  const iconButton = (Icon: LucideIcon, label: string, onClick: () => void, extra = {}) => (
    <button
      type="button"
      onClick={onClick}
      className="min-w-[52px] flex flex-col items-center gap-0.5 text-[15px] font-bold leading-[19px] text-[#1F2933] whitespace-nowrap cursor-pointer active:scale-[0.97] transition-transform"
      {...extra}
    >
      <span className="w-[46px] h-[46px] rounded-full bg-[#FFFFFF] border-2 border-[#1F2933] flex items-center justify-center">
        <Icon aria-hidden="true" className="w-6 h-6" strokeWidth={2.3} />
      </span>
      {label}
    </button>
  );

  return (
    <header className="relative z-30 w-full pt-3 pb-3 flex items-start justify-between gap-2">
      {screen === 'home' ? (
        <div className="flex items-center gap-2 min-w-0 min-h-[46px]">
          <span className="w-[42px] h-[42px] rounded-full bg-[#24588F] border-2 border-[#1F2933] flex items-center justify-center shrink-0">
            <ShieldCheck aria-hidden="true" className="w-6 h-6 text-[#FFFFFF]" strokeWidth={2.2} />
          </span>
          <h1 className="text-[21px] sm:text-[26px] font-extrabold tracking-tight text-[#1F2933]">JagaCare</h1>
        </div>
      ) : (
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 min-h-[48px] text-[21px] font-bold text-[#1F2933] cursor-pointer active:scale-[0.98] transition-transform"
        >
          <span className="w-[46px] h-[46px] rounded-full bg-[#24588F] border-2 border-[#1F2933] flex items-center justify-center shrink-0">
            <ArrowLeft aria-hidden="true" className="w-6 h-6 text-[#FFFFFF]" strokeWidth={2.5} />
          </span>
          {l.back}
        </button>
      )}

      <div className="flex items-start gap-1 shrink-0">
        {iconButton(CircleQuestionMark, l.guide, onOpenGuide)}
        <div ref={menuRef} className="relative">
          {iconButton(Languages, l.languageShort, () => setIsMenuOpen(!isMenuOpen), {
            'aria-label': l.language,
            'aria-expanded': isMenuOpen,
          })}
          {isMenuOpen && (
            <div
              role="group"
              aria-label={l.language}
              className="absolute right-[-56px] top-[74px] w-[230px] rounded-[24px] bg-[#FFFFFF] border-2 border-[#1F2933] p-2.5 space-y-2 shadow-[0_8px_24px_rgba(24,24,27,0.25)]"
            >
              {LANGUAGE_OPTIONS.map(({ code, label }) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={language === code}
                  onClick={() => {
                    onSelectLanguage(code);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full min-h-[54px] px-4 rounded-full border-2 border-[#1F2933] flex items-center justify-between text-[20px] font-bold cursor-pointer ${
                    language === code ? 'bg-[#24588F] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#1F2933] hover:bg-[#E8F0F8]'
                  }`}
                >
                  {label}
                  {language === code && <Check aria-hidden="true" className="w-5 h-5" strokeWidth={3} />}
                </button>
              ))}
            </div>
          )}
        </div>
        {iconButton(Users, l.family, onOpenFamilyModal)}
      </div>
    </header>
  );
}
