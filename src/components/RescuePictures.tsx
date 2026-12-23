import type { ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Bluetooth,
  Bug,
  Check,
  Flashlight,
  HatGlasses,
  KeyRound,
  Landmark,
  Lock,
  LogOut,
  MessageCircle,
  Phone as PhoneIcon,
  Plane,
  ReceiptText,
  RotateCcw,
  Smartphone,
  Trash2,
  Users,
  Wallet,
  WifiOff,
  X,
} from 'lucide-react';
import { PointingHand } from './PointingHand';
import type { LucideIcon } from 'lucide-react';
import type { EmergencyScenario } from '../types';
import type { RescuePictureText } from '../i18n/rescuePictures';

// Pictures for the rescue guide, drawn in code so the words follow the chosen language.
// They are decorative: the step next to each picture says the same thing.

function Scene({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="relative mt-3 h-[148px] rounded-[18px] bg-[#F7F6F3] border-[1.8px] border-[#1F2933] overflow-hidden flex items-center justify-center gap-1.5 min-[400px]:gap-3 px-2 select-none"
    >
      {children}
    </div>
  );
}

const BADGES = {
  no: { Icon: X, bg: 'bg-[#C62828]' },
  yes: { Icon: Check, bg: 'bg-[#15803D]' },
  lock: { Icon: Lock, bg: 'bg-[#15803D]' },
  bug: { Icon: Bug, bg: 'bg-[#C62828]' },
  out: { Icon: LogOut, bg: 'bg-[#15803D]' },
};

/** Red cross, green tick and so on, placed on the corner of a picture. */
export function Badge({ kind }: { kind: keyof typeof BADGES }) {
  const { Icon, bg } = BADGES[kind];
  return (
    <span className={`absolute -right-2.5 -bottom-2.5 w-9 h-9 rounded-full border-2 border-[#1F2933] flex items-center justify-center ${bg}`}>
      <Icon className="w-5 h-5 text-[#FFFFFF]" strokeWidth={3.2} />
    </span>
  );
}

function Tile({ Icon, badge, tone = 'plain' }: { Icon: LucideIcon; badge?: keyof typeof BADGES; tone?: 'plain' | 'blue' | 'bad' }) {
  const colours = {
    plain: 'bg-[#FFFFFF] text-[#1F2933]',
    blue: 'bg-[#24588F] text-[#FFFFFF]',
    bad: 'bg-[#FEF2F2] text-[#C62828]',
  }[tone];
  return (
    <span className={`relative w-16 h-16 min-[400px]:w-[74px] min-[400px]:h-[74px] shrink-0 rounded-[20px] border-2 border-[#1F2933] flex items-center justify-center ${colours}`}>
      <Icon className="w-9 h-9 min-[400px]:w-10 min-[400px]:h-10" strokeWidth={2.2} />
      {badge && <Badge kind={badge} />}
    </span>
  );
}

const Arrow = () => <ArrowRight className="w-6 h-6 shrink-0 text-[#1F2933]" strokeWidth={3} />;

function TapHand({ className }: { className: string }) {
  return <PointingHand className={`guide-tap absolute w-12 h-12 text-[#1F2933] ${className}`} strokeWidth={2} />;
}

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="w-[31%] flex flex-col items-center gap-2 text-center">
      {children}
      <span className="text-[16px] font-bold leading-[20px] text-[#1F2933]">{label}</span>
    </span>
  );
}

function Snapshot({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="relative w-[62px] h-[70px] rounded-[12px] bg-[#FFFFFF] border-2 border-[#1F2933] flex items-center justify-center text-[#24588F]">
      <span className="absolute inset-1 rounded-[8px] border-2 border-dashed border-[#24588F]" />
      <Icon className="w-8 h-8" strokeWidth={2.3} />
    </span>
  );
}

function Code({ children, badge }: { children: ReactNode; badge?: keyof typeof BADGES }) {
  return (
    <span className="relative shrink-0 rounded-[16px] rounded-bl-[4px] bg-[#FFFFFF] border-2 border-[#1F2933] px-3 py-3 text-[23px] font-extrabold tracking-wider text-[#1F2933] tabular-nums">
      {children}
      {badge && <Badge kind={badge} />}
    </span>
  );
}

function QuickPanel() {
  const rows = [
    { Icon: Plane, on: true },
    { Icon: WifiOff, on: false },
    { Icon: Bluetooth, on: false },
    { Icon: Flashlight, on: false },
  ];
  return (
    <Scene>
      <div className="absolute top-3 w-[248px] h-[200px] rounded-[26px] bg-[#FFFFFF] border-[3px] border-[#1F2933] px-3 pt-6">
        <span className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-[#1F2933]" />
        <div className="rounded-[16px] bg-[#E8F0F8] p-2.5 flex justify-between">
          {rows.map(({ Icon, on }, i) => (
            <span
              key={i}
              className={`w-[46px] h-[46px] rounded-full flex items-center justify-center border-2 ${
                on ? 'bg-[#24588F] border-[#1F2933] text-[#FFFFFF]' : 'bg-[#FFFFFF] border-[#A1A1AA] text-[#71717A]'
              }`}
            >
              <Icon className="w-6 h-6" strokeWidth={2.4} />
            </span>
          ))}
        </div>
      </div>
      <TapHand className="left-1/2 -ml-[98px] top-[82px]" />
    </Scene>
  );
}

// One picture for each step, in the same order as the steps in translations.ts
const STEP_PICTURES: Record<EmergencyScenario, ((text: RescuePictureText) => ReactNode)[]> = {
  money: [
    () => (
      <Scene>
        <Tile Icon={PhoneIcon} tone="blue" />
        <Arrow />
        <Tile Icon={Landmark} />
        <Arrow />
        <Tile Icon={Banknote} badge="lock" />
      </Scene>
    ),
    () => (
      <Scene>
        <span className="text-[60px] font-extrabold leading-none tracking-wider text-[#1F2933] tabular-nums">997</span>
        <span className="relative ml-3 w-[78px] h-[78px] rounded-full bg-[#15803D] border-2 border-[#1F2933] flex items-center justify-center">
          <PhoneIcon className="w-9 h-9 text-[#FFFFFF]" strokeWidth={2.4} />
          <TapHand className="left-9 top-10" />
        </span>
      </Scene>
    ),
    (text) => (
      <Scene>
        <Labelled label={text.chat}><Snapshot Icon={MessageCircle} /></Labelled>
        <Labelled label={text.number}><Snapshot Icon={PhoneIcon} /></Labelled>
        <Labelled label={text.receipt}><Snapshot Icon={ReceiptText} /></Labelled>
      </Scene>
    ),
    (text) => (
      <Scene>
        <Tile Icon={HatGlasses} tone="bad" />
        <span className="relative min-w-0 ml-1.5 mr-3 rounded-[16px] rounded-bl-[4px] bg-[#FFFFFF] border-2 border-[#1F2933] px-3 py-2.5 text-[17px] font-bold leading-[23px] text-[#1F2933]">
          {text.refundOffer}
          <Badge kind="no" />
        </span>
      </Scene>
    ),
  ],
  apk: [
    () => <QuickPanel />,
    () => (
      <Scene>
        <Tile Icon={Smartphone} tone="bad" badge="bug" />
        <Arrow />
        <Tile Icon={Smartphone} badge="yes" />
        <Arrow />
        <Tile Icon={Landmark} />
      </Scene>
    ),
    () => (
      <Scene>
        <Tile Icon={Landmark} badge="no" />
        <span className="w-5" />
        <Tile Icon={Wallet} badge="no" />
      </Scene>
    ),
    () => (
      <Scene>
        <Tile Icon={Trash2} badge="no" />
        <span className="w-5" />
        <Tile Icon={RotateCcw} badge="no" />
      </Scene>
    ),
  ],
  otp: [
    () => (
      <Scene>
        <Tile Icon={PhoneIcon} tone="blue" />
        <Arrow />
        <Tile Icon={Landmark} badge="lock" />
      </Scene>
    ),
    () => (
      <Scene>
        <Tile Icon={PhoneIcon} tone="blue" />
        <Arrow />
        <Tile Icon={Users} />
      </Scene>
    ),
    (text) => (
      <Scene>
        <span className="flex flex-col items-center gap-1.5">
          <Code>482 913</Code>
          <span className="text-[16px] font-bold leading-[20px] text-[#1F2933]">{text.newCode}</span>
        </span>
        <Arrow />
        <Tile Icon={HatGlasses} tone="bad" badge="out" />
      </Scene>
    ),
    () => (
      <Scene>
        <Code badge="no">482 913</Code>
        <span className="w-2" />
        <Arrow />
        <Tile Icon={HatGlasses} tone="bad" />
      </Scene>
    ),
  ],
};

export function RescueStepPicture({ scenario, step, text }: { scenario: EmergencyScenario; step: number; text: RescuePictureText }) {
  return (
    <>
      {STEP_PICTURES[scenario][step]?.(text)}
      {scenario === 'apk' && step === 0 && (
        <p className="mt-1.5 text-[18px] leading-[26px] text-[#52525B]">{text.phoneMayDiffer}</p>
      )}
    </>
  );
}

const SCENARIO_ICONS: Record<EmergencyScenario, { Icon: LucideIcon; Small: LucideIcon }> = {
  money: { Icon: Banknote, Small: ArrowUpRight },
  apk: { Icon: Smartphone, Small: Bug },
  otp: { Icon: MessageCircle, Small: KeyRound },
};

/** Large picture inside each "What happened?" button. */
export function ScenarioIcon({ scenario }: { scenario: EmergencyScenario }) {
  const { Icon, Small } = SCENARIO_ICONS[scenario];
  return (
    <span aria-hidden="true" className="relative w-[60px] h-[60px] shrink-0 rounded-[18px] bg-[#FFFFFF] border-2 border-[#C62828] flex items-center justify-center text-[#C62828]">
      <Icon className="w-9 h-9" strokeWidth={2.2} />
      <span className="absolute -right-2 -bottom-2 w-7 h-7 rounded-full bg-[#C62828] border-2 border-[#FFFFFF] flex items-center justify-center">
        <Small className="w-4 h-4 text-[#FFFFFF]" strokeWidth={3} />
      </span>
    </span>
  );
}
