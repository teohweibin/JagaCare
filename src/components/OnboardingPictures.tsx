import type { ReactNode } from 'react';
import {
  AlertTriangle,
  Camera,
  Check,
  Hand,
  Heart,
  Landmark,
  MessageCircle,
  Phone as PhoneIcon,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PointingHand } from './PointingHand';
import type { TranslationBundle } from '../i18n/translations';

// "How to" pictures for the guide. They are drawn with HTML instead of image files so the
// words inside follow the chosen language and the button looks like the real one in the app.
// Most are decorative: the title and caption next to each picture carry the same meaning.

export type PhoneKind = 'iphone' | 'android';
type PictureText = TranslationBundle['onboarding']['pictures'];

function Scene({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-[252px] rounded-[24px] bg-[#E8F0F8] border-[1.8px] border-[#1F2933] overflow-hidden flex items-center justify-center select-none"
    >
      {children}
    </div>
  );
}

function Phone({ children, narrow = false }: { children: ReactNode; narrow?: boolean }) {
  return (
    <div
      className={`relative h-[228px] rounded-[26px] bg-[#FFFFFF] border-[3px] border-[#1F2933] px-3 pt-5 pb-3 ${
        narrow ? 'w-[148px]' : 'w-[176px]'
      }`}
    >
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1.5 rounded-full bg-[#1F2933]" />
      {children}
    </div>
  );
}

function ScamChat({ text }: { text: PictureText }) {
  return (
    <div className="mt-2 rounded-[16px] rounded-tl-[4px] bg-[#FEF2F2] border-2 border-[#C62828] p-2.5 text-left">
      <AlertTriangle className="w-6 h-6 text-[#C62828]" strokeWidth={2.6} />
      <p className="mt-1 text-[15px] font-bold leading-[20px] text-[#1F2933]">{text.scamMessage}</p>
      <p className="mt-1 text-[15px] font-bold leading-[20px] text-[#1D4ED8] underline">
        {text.scamLink}
      </p>
    </div>
  );
}

/** Step 1: a worrying message arrives. Do not touch it. */
export function StopPicture({ text }: { text: PictureText }) {
  return (
    <Scene>
      <Phone>
        <ScamChat text={text} />
      </Phone>
      <div className="absolute left-1/2 bottom-4 ml-10 w-[84px] h-[84px] rounded-full bg-[#C62828] border-[3px] border-[#1F2933] flex items-center justify-center">
        <Hand className="w-12 h-12 text-[#FFFFFF]" strokeWidth={2.4} />
      </div>
    </Scene>
  );
}

function PressHand({ side, top }: { side: 'left' | 'right'; top: number }) {
  return (
    <div
      className={`absolute ${side === 'left' ? 'right-full mr-[15px] guide-press-right' : 'left-full ml-[15px] guide-press-left'}`}
      style={{ top }}
    >
      <PointingHand
        className={`w-9 h-9 text-[#1F2933] ${side === 'left' ? 'rotate-90' : '-rotate-90'}`}
        strokeWidth={2}
      />
    </div>
  );
}

function SideButton({
  side,
  top,
  height,
  active = false,
}: {
  side: 'left' | 'right';
  top: number;
  height: number;
  active?: boolean;
}) {
  return (
    <div
      className={`absolute w-[11px] border-2 border-[#1F2933] ${
        side === 'left' ? 'right-full rounded-l-[5px]' : 'left-full rounded-r-[5px]'
      } ${active ? 'bg-[#C62828]' : 'bg-[#D4D4D8]'}`}
      style={{ top, height }}
    />
  );
}

/** Step 2: which two phone buttons to press together for a screenshot. */
export function ScreenshotPicture({ text, phone }: { text: PictureText; phone: PhoneKind }) {
  return (
    <Scene>
      <div className="relative">
        {phone === 'iphone' ? (
          <>
            <SideButton side="left" top={58} height={34} active />
            <SideButton side="left" top={100} height={34} />
            <SideButton side="right" top={70} height={52} active />
            <PressHand side="left" top={57} />
            <PressHand side="right" top={78} />
          </>
        ) : (
          <>
            <SideButton side="right" top={42} height={32} />
            <SideButton side="right" top={72} height={32} active />
            <SideButton side="right" top={132} height={40} active />
            <PressHand side="right" top={70} />
            <PressHand side="right" top={134} />
          </>
        )}
        <Phone narrow>
          <ScamChat text={text} />
          <div className="absolute inset-1.5 rounded-[18px] border-[3px] border-dashed border-[#24588F]" />
          <div className="absolute left-1/2 -translate-x-1/2 bottom-3 w-12 h-12 rounded-full bg-[#24588F] border-2 border-[#1F2933] flex items-center justify-center">
            <Camera className="w-6 h-6 text-[#FFFFFF]" strokeWidth={2.4} />
          </div>
        </Phone>
      </div>
    </Scene>
  );
}

/** Step 3: the green photo square on the JagaCare home page. */
export function UploadPicture({ brand }: { brand: string }) {
  return (
    <Scene>
      <Phone>
        <div className="mt-1.5 flex items-center gap-1.5">
          <ShieldCheck className="w-5 h-5 shrink-0 text-[#1F2933]" fill="#D8E5F2" strokeWidth={2.2} />
          <span className="text-[14px] font-extrabold text-[#1F2933] truncate">{brand}</span>
        </div>
        <div className="mt-3 -mx-1 grid grid-cols-2 gap-1.5">
          <div className="h-[62px] rounded-[14px] bg-[#24588F] border-[2.5px] border-[#1F2933] flex items-center justify-center">
            <Camera className="w-8 h-8 text-[#FFFFFF]" strokeWidth={2.5} />
          </div>
          {[MessageCircle, PhoneIcon, Landmark].map((Icon, i) => (
            <div key={i} className="h-[62px] rounded-[14px] bg-[#F4F4F5] border-2 border-[#A1A1AA] flex items-center justify-center">
              <Icon className="w-6 h-6 text-[#A1A1AA]" strokeWidth={2.3} />
            </div>
          ))}
        </div>
      </Phone>
      <div className="guide-tap absolute left-1/2 top-[104px] -ml-12">
        <PointingHand className="w-[68px] h-[68px] text-[#1F2933]" strokeWidth={1.8} />
      </div>
    </Scene>
  );
}

/** Step 4: what the three result colours mean. */
export function ResultPicture({ text }: { text: PictureText }) {
  const rows = [
    { ...text.stop, Icon: X, bg: '#C62828', fg: '#FFFFFF' },
    { ...text.wait, Icon: Hand, bg: '#B45309', fg: '#FFFFFF' },
    { ...text.safe, Icon: Check, bg: '#15803D', fg: '#FFFFFF' },
  ];
  return (
    <div className="space-y-2.5">
      {rows.map(({ label, meaning, Icon, bg, fg }) => (
        <div
          key={label}
          className="min-h-[76px] rounded-[22px] border-2 border-[#1F2933] px-4 py-2.5 flex items-center gap-4"
          style={{ backgroundColor: bg, color: fg }}
        >
          <Icon aria-hidden="true" className="w-11 h-11 shrink-0" strokeWidth={3} />
          <div className="text-left">
            <p className="text-[21px] font-extrabold leading-[26px]">{label}</p>
            <p className="text-[18px] font-bold leading-[23px]">{meaning}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Step 5: asking a family member, shown as a short chat. */
export function FamilyPicture({ text }: { text: PictureText }) {
  return (
    <div
      aria-hidden="true"
      className="rounded-[24px] bg-[#E8F0F8] border-[1.8px] border-[#1F2933] p-3.5 space-y-2 select-none"
    >
      <div className="ml-auto w-fit max-w-[85%] rounded-[18px] rounded-br-[4px] bg-[#24588F] border-2 border-[#1F2933] px-4 py-2 text-[17px] font-bold text-[#FFFFFF]">
        {text.askFamily}
      </div>
      <div className="flex items-end gap-2">
        <div className="w-10 h-10 shrink-0 rounded-full bg-[#F6C344] border-2 border-[#1F2933] flex items-center justify-center">
          <Heart className="w-5 h-5 text-[#C62828]" fill="#C62828" />
        </div>
        <div className="w-fit max-w-[80%] rounded-[18px] rounded-bl-[4px] bg-[#FFFFFF] border-2 border-[#1F2933] px-4 py-2 text-[17px] font-bold text-[#1F2933]">
          {text.familyReply}
        </div>
      </div>
    </div>
  );
}
