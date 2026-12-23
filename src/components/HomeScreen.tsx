import { useRef, useState } from 'react';
import { Camera, Landmark, MessageCircle, Phone, TriangleAlert } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Language } from '../types';
import { LAYOUT_COPY } from '../i18n/layout';
import { TRANSLATIONS } from '../i18n/translations';
import { PosterCarousel } from './PosterCarousel';

export type CheckTab = 'message' | 'phone' | 'bank';

interface HomeScreenProps {
  language: Language;
  onUploadImage: (file: File) => void;
  onOpenCheck: (tab: CheckTab) => void;
  onOpenEmergency: () => void;
  onOpenAlerts: () => void;
}

const MAX_IMAGE_BYTES = 20 * 1024 * 1024;

function Tile({ icon: Icon, label, onClick }: {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-[clamp(118px,16.5svh,160px)] rounded-[22px] bg-[#E8F0F8] border-2 border-[#1F2933] px-1.5 py-2.5 [@media(max-height:760px)]:min-h-[104px] [@media(max-height:760px)]:py-1.5 flex flex-col items-center justify-center gap-2 [@media(max-height:760px)]:gap-1 text-center cursor-pointer active:scale-[0.98] transition-transform"
    >
      <span className="w-[48px] h-[48px] [@media(max-height:760px)]:w-10 [@media(max-height:760px)]:h-10 rounded-full bg-[#FFFFFF] border-2 border-[#1F2933] flex items-center justify-center shrink-0">
        <Icon aria-hidden="true" className="w-7 h-7 text-[#24588F]" strokeWidth={2.3} />
      </span>
      <span className="text-[20px] [:lang(zh)_&]:text-[22px] font-extrabold leading-[25px] text-[#1F2933] text-balance">{label}</span>
    </button>
  );
}

/** The home page: four things to check, then the rescue guide, then posters. The guide stays in view on small phones. */
export function HomeScreen({ language, onUploadImage, onOpenCheck, onOpenEmergency, onOpenAlerts }: HomeScreenProps) {
  const t = TRANSLATIONS[language].home;
  const l = LAYOUT_COPY[language];
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [tooLarge, setTooLarge] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setTooLarge(file.size > MAX_IMAGE_BYTES);
    if (file.size <= MAX_IMAGE_BYTES) onUploadImage(file);
  };

  return (
    <div className="flex flex-col gap-3">
      <section
        aria-labelledby="tiles-heading"
        className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#1F2933] p-3"
      >
        <h2 id="tiles-heading" className="sr-only">{l.tilesLabel}</h2>
        <p className="mb-2 text-[20px] font-bold leading-[26px] text-[#1F2933] text-center text-balance">{l.scope}</p>
        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
          aria-label={l.tilePhoto}
        />
        <div className="grid grid-cols-2 gap-2.5">
          <Tile icon={Camera} label={l.tilePhoto} onClick={() => imageInputRef.current?.click()} />
          <Tile icon={MessageCircle} label={l.tileMessage} onClick={() => onOpenCheck('message')} />
          <Tile icon={Phone} label={l.tilePhone} onClick={() => onOpenCheck('phone')} />
          <Tile icon={Landmark} label={l.tileBank} onClick={() => onOpenCheck('bank')} />
        </div>
        {tooLarge && (
          <p role="alert" className="mt-3 rounded-[18px] bg-[#FEF2F2] border-2 border-[#C62828] px-4 py-3 text-[20px] font-semibold leading-[28px] text-[#7F1D1D]">
            {t.imageTooLargeError}
          </p>
        )}
        <p className="mt-2 px-1 text-[17px] leading-[22px] text-[#52525B] text-center">
          {l.photoNote}
        </p>
      </section>

      <button
        type="button"
        onClick={onOpenEmergency}
        className="w-full min-h-[80px] rounded-[26px] bg-[#C62828] border-2 border-[#1F2933] px-3 py-3 flex items-center gap-3 text-left cursor-pointer hover:bg-[#A61E1E] active:scale-[0.99] transition-transform"
      >
        <span className="w-[52px] h-[52px] rounded-full bg-[#FFFFFF] border-2 border-[#1F2933] flex items-center justify-center shrink-0">
          <TriangleAlert aria-hidden="true" className="w-8 h-8 text-[#C62828]" strokeWidth={2.4} />
        </span>
        <span className="min-w-0 flex-1 text-[#FFFFFF]">
          <span className={`block font-extrabold leading-[28px] ${language === 'ms' ? 'text-[21px]' : 'text-[24px]'}`}>{l.rescue}</span>
          <span className="block mt-0.5 text-[19px] font-bold leading-[25px]">{t.rescueNow}</span>
        </span>
      </button>

      <PosterCarousel
        language={language}
        onOpenAlerts={onOpenAlerts}
        onOpenEmergency={onOpenEmergency}
      />
    </div>
  );
}
