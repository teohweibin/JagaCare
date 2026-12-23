import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Square,
} from 'lucide-react';
import type { Language, TrustedFamilyContact } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { configureUtteranceVoice, countDigits } from '../utils/formatters';
import { BackgroundShapes } from './BackgroundShapes';
import { StackedCard } from './StackedCard';
import {
  FamilyPicture,
  ResultPicture,
  ScreenshotPicture,
  StopPicture,
  UploadPicture,
} from './OnboardingPictures';
import type { PhoneKind } from './OnboardingPictures';

interface OnboardingGuideProps {
  isOpen: boolean;
  language: Language;
  initialContact: TrustedFamilyContact | null;
  onSelectLanguage: (lang: Language) => void;
  onSaveFamilyAndFinish: (contact: TrustedFamilyContact) => void;
  onClose: () => void;
}

const LANGUAGE_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ms', label: 'Bahasa Melayu' },
  { code: 'zh', label: '中文' },
];

const STEPS = ['stop', 'screenshot', 'upload', 'result', 'family'] as const;
const LAST_STEP = STEPS.length - 1;

const PHONE_OPTIONS: Array<{ kind: PhoneKind; label: string }> = [
  { kind: 'android', label: 'Android / Samsung' },
  { kind: 'iphone', label: 'iPhone' },
];

function detectPhoneKind(): PhoneKind {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) ? 'iphone' : 'android';
}

export function OnboardingGuide({
  isOpen,
  language,
  initialContact,
  onSelectLanguage,
  onSaveFamilyAndFinish,
  onClose,
}: OnboardingGuideProps) {
  const [step, setStep] = useState(0);
  const [phoneKind, setPhoneKind] = useState<PhoneKind>(detectPhoneKind);
  const [familyName, setFamilyName] = useState('');
  const [familyPhone, setFamilyPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const t = TRANSLATIONS[language];
  const ob = t.onboarding;
  const stepId = STEPS[step];

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setFamilyName(initialContact?.name ?? '');
      setFamilyPhone(initialContact?.phone ?? '');
      setFormError('');
      stopSpeech();
    } else {
      stopSpeech();
    }
  }, [isOpen, initialContact]);

  useEffect(() => {
    stopSpeech();
  }, [language]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!isOpen) return null;

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    window.speechSynthesis.cancel();

    let textToSpeak = '';
    if (stepId === 'family') {
      textToSpeak = `${ob.slide3.title}. ${ob.slide3.subtitle} ${ob.slide3.homeScreenTip}`;
    } else if (stepId === 'result') {
      const { stop, wait, safe } = ob.pictures;
      textToSpeak = [
        ob.steps.result.title,
        ...[stop, wait, safe].map((row) => `${row.label}. ${row.meaning}`),
      ].join('. ');
    } else {
      textToSpeak = `${ob.steps[stepId].title}. ${ob.steps[stepId].caption}`;
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    configureUtteranceVoice(utterance, language);

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const goToStep = (nextStep: number) => {
    stopSpeech();
    setFormError('');
    setStep(nextStep);
  };

  const handleSaveAndStart = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = familyName.trim();
    const trimmedPhone = familyPhone.trim();

    if (!trimmedName) {
      setFormError(t.familyModal.nameError);
      return;
    }
    if (countDigits(trimmedPhone) < 7) {
      setFormError(t.familyModal.phoneError);
      return;
    }

    stopSpeech();
    onSaveFamilyAndFinish({ name: trimmedName, phone: trimmedPhone });
  };

  const handleClose = () => {
    stopSpeech();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-gradient-to-b from-[#EFEAFC] via-[#FAF5F0] to-[#DCF5EC] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t.brandTitle}
    >
      <BackgroundShapes />

      <div className="relative z-10 mx-auto max-w-[680px] px-[22px] py-5 pb-12 min-h-screen flex flex-col">
        {/* Top Row: Brand Mark + Clear Skip Button */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-[#5CE094] border-2 border-[#18181B] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#18181B]" strokeWidth={2.3} />
            </div>
            <span className="text-[22px] font-extrabold text-[#18181B] truncate">
              {t.brandTitle}
            </span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="min-h-[48px] px-5 py-2 rounded-full bg-[#FFFFFF] border-2 border-[#18181B] text-[17px] font-bold text-[#18181B] cursor-pointer hover:bg-[#EFEAFC] active:scale-[0.98] transition-transform shrink-0"
          >
            {ob.skipButton}
          </button>
        </div>

        {/* Main Layered Pastel Onboarding Card */}
        <div className="flex-1 flex flex-col justify-center">
          <StackedCard surfaceColor="#FFFFFF" wrapperClassName="mb-4" className="p-6 sm:p-7">
            {/* Slide 1 Language Selector */}
            {step === 0 && (
              <div
                role="group"
                aria-label="Language"
                className="mb-6 grid grid-cols-3 gap-2"
              >
                {LANGUAGE_OPTIONS.map((opt) => {
                  const isActive = language === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        stopSpeech();
                        onSelectLanguage(opt.code);
                      }}
                      aria-pressed={isActive}
                      className={`min-h-[48px] px-1.5 py-1.5 rounded-full border-2 border-[#18181B] flex items-center justify-center gap-1 text-[15px] sm:text-[16px] font-bold cursor-pointer transition-colors active:scale-[0.98] ${
                        isActive
                          ? 'bg-[#8257E5] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] text-[#18181B] hover:bg-[#EFEAFC]'
                      }`}
                    >
                      {isActive && <Check className="hidden sm:block w-4 h-4 shrink-0" strokeWidth={3} />}
                      <span className="leading-[19px]">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Picture steps: one picture, one title, one short line */}
            {stepId !== 'family' && (
              <div className="text-center">
                {stepId === 'screenshot' && (
                  <div
                    role="group"
                    aria-label={ob.phoneChoiceLabel}
                    className="mb-4 grid grid-cols-2 gap-2"
                  >
                    {PHONE_OPTIONS.map(({ kind, label }) => (
                      <button
                        key={kind}
                        type="button"
                        onClick={() => setPhoneKind(kind)}
                        aria-pressed={phoneKind === kind}
                        className={`min-h-[48px] px-2 py-2 rounded-full border-2 border-[#18181B] text-[16px] font-bold cursor-pointer ${
                          phoneKind === kind
                            ? 'bg-[#8257E5] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] text-[#18181B] hover:bg-[#EFEAFC]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}

                {stepId === 'stop' && <StopPicture text={ob.pictures} />}
                {stepId === 'screenshot' && (
                  <ScreenshotPicture text={ob.pictures} phone={phoneKind} />
                )}
                {stepId === 'upload' && (
                  <UploadPicture brand={t.brandTitle} buttonLabel={t.home.uploadPhotoTitle} />
                )}

                <h2
                  className={`text-[26px] font-extrabold leading-[33px] text-[#18181B] text-balance ${
                    stepId === 'result' ? 'mb-4' : 'mt-4'
                  }`}
                >
                  {ob.steps[stepId].title}
                </h2>
                {stepId === 'result' ? (
                  <ResultPicture text={ob.pictures} />
                ) : (
                  <p className="mt-1.5 text-[20px] leading-[28px] text-[#18181B] text-balance">
                    {ob.steps[stepId].caption}
                  </p>
                )}
              </div>
            )}

            {/* Last step: save a family contact (Optional) */}
            {stepId === 'family' && (
              <div>
                <FamilyPicture text={ob.pictures} />
                <h2 className="mt-4 text-[24px] font-extrabold leading-[31px] text-[#18181B]">
                  {ob.slide3.title}
                </h2>

                <p className="mt-2.5 text-[18px] leading-[26px] text-[#52525B]">
                  {ob.slide3.subtitle}
                </p>

                <form
                  id="onboarding-family-form"
                  onSubmit={handleSaveAndStart}
                  className="mt-4 space-y-3.5"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="onboarding-family-name"
                      className="block text-[18px] font-bold text-[#18181B] mb-1.5"
                    >
                      {t.familyModal.nameLabel}
                    </label>
                    <input
                      id="onboarding-family-name"
                      type="text"
                      value={familyName}
                      onChange={(e) => {
                        setFamilyName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder={t.familyModal.namePlaceholder}
                      className="w-full min-h-[54px] px-5 py-3 rounded-full bg-[#EFEAFC] border-[1.6px] border-[#18181B] text-[18px] text-[#18181B] placeholder:text-[#52525B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="onboarding-family-phone"
                      className="block text-[18px] font-bold text-[#18181B] mb-1.5"
                    >
                      {t.familyModal.phoneLabel}
                    </label>
                    <input
                      id="onboarding-family-phone"
                      type="tel"
                      inputMode="tel"
                      value={familyPhone}
                      onChange={(e) => {
                        setFamilyPhone(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder={t.familyModal.phonePlaceholder}
                      className="w-full min-h-[54px] px-5 py-3 rounded-full bg-[#EFEAFC] border-[1.6px] border-[#18181B] text-[18px] text-[#18181B] placeholder:text-[#52525B]"
                    />
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="rounded-[18px] bg-[#FEF2F2] border-[1.8px] border-[#DC2626] px-4 py-3 text-[18px] font-semibold text-[#7F1D1D]"
                    >
                      {formError}
                    </div>
                  )}
                </form>
              </div>
            )}

            {/* Read Aloud Accessibility Button on Every Slide */}
            <div className="mt-5">
              <button
                type="button"
                onClick={handleToggleSpeech}
                className={`w-full min-h-[54px] px-5 py-2.5 rounded-full border-2 border-[#18181B] flex items-center justify-center gap-2 text-[18px] font-bold cursor-pointer active:scale-[0.99] transition-transform ${
                  isSpeaking
                    ? 'bg-[#DC2626] text-[#FFFFFF]'
                    : 'bg-[#FAF5F0] text-[#18181B] hover:bg-[#EFEAFC]'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Square className="w-5 h-5 fill-current shrink-0" />
                    <span>{ob.stopReadingButton}</span>
                  </>
                ) : (
                  <span>{ob.readAloudButton}</span>
                )}
              </button>
            </div>

            {/* Progress */}
            <div className="mt-4 flex flex-col items-center gap-2">
              <p className="text-[17px] font-bold text-[#52525B]">
                {ob.stepLabel(step + 1, STEPS.length)}
              </p>
              <div aria-hidden="true" className="flex items-center gap-2.5">
                {STEPS.map((id, idx) => (
                  <span
                    key={id}
                    className={`h-3.5 rounded-full border-[1.8px] border-[#18181B] transition-all ${
                      step === idx ? 'w-9 bg-[#8257E5]' : 'w-3.5 bg-[#FFFFFF]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            {step < LAST_STEP ? (
              <div className="mt-5 flex items-center gap-3">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => goToStep(step - 1)}
                    aria-label={ob.backButtonLabel}
                    className="w-[58px] h-[58px] rounded-full bg-[#5CE094] border-2 border-[#18181B] flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#4cd386] active:scale-[0.97] transition-transform"
                  >
                    <ArrowLeft className="w-6 h-6 text-[#18181B]" strokeWidth={2.6} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => goToStep(step + 1)}
                  className="flex-1 min-h-[58px] px-6 py-3 rounded-full bg-[#5CE094] border-2 border-[#18181B] flex items-center justify-center gap-2 text-[20px] font-bold text-[#18181B] cursor-pointer hover:bg-[#4cd386] active:scale-[0.99] transition-transform"
                >
                  <span>{ob.nextButton}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={2.6} />
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => goToStep(step - 1)}
                    aria-label={ob.backButtonLabel}
                    className="w-[58px] h-[58px] rounded-full bg-[#5CE094] border-2 border-[#18181B] flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#4cd386] active:scale-[0.97] transition-transform"
                  >
                    <ArrowLeft className="w-6 h-6 text-[#18181B]" strokeWidth={2.6} />
                  </button>

                  <button
                    type="submit"
                    form="onboarding-family-form"
                    className="flex-1 min-h-[58px] px-6 py-3 rounded-full bg-[#5CE094] border-2 border-[#18181B] flex items-center justify-center text-[19px] sm:text-[20px] font-bold text-[#18181B] cursor-pointer hover:bg-[#4cd386] active:scale-[0.99] transition-transform"
                  >
                    {ob.slide3.saveAndStartButton}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full min-h-[54px] px-6 py-2.5 rounded-full bg-[#FFFFFF] border-2 border-[#18181B] text-[18px] font-bold text-[#18181B] cursor-pointer hover:bg-[#FAF5F0] active:scale-[0.99] transition-transform"
                >
                  {ob.slide3.skipForNowButton}
                </button>

                <div className="rounded-[18px] bg-[#ECFDF3] border-[1.6px] border-[#18181B] px-4 py-3.5 text-[17px] sm:text-[18px] font-semibold leading-[26px] text-[#14532D]">
                  {ob.slide3.homeScreenTip}
                </div>
              </div>
            )}
          </StackedCard>
        </div>
      </div>
    </div>
  );
}
