import { useEffect, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Camera,
  CheckCircle2,
  Clipboard,
  ExternalLink,
  FileAudio,
  Landmark,
  Loader2,
  Phone,
  RotateCcw,
  Share2,
  ShieldAlert,
  Square,
  Volume2,
} from 'lucide-react';
import type {
  AnalysisResult,
  HistoryEntry,
  Language,
  SubmittedInput,
  TrustedFamilyContact,
  Verdict,
} from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import {
  buildWhatsAppShareUrl,
  configureUtteranceVoice,
  detectRelevantPortals,
  extractPhoneNumbers,
} from '../utils/formatters';
import {
  getLocalScamFlag,
  normalizeFlagKey,
  removeLocalScamFlag,
  saveLocalScamFlag,
} from '../utils/localFlags';
import type { FlagTargetKind, LocalScamFlag } from '../utils/localFlags';
import {
  getVerdictBanner,
  isPoliceCheckMissing,
  isPoliceCheckPending,
} from '../utils/lookupStatus';
import { PoliceCheckCard } from './PoliceCheckCard';
import { StackedCard } from './StackedCard';
import { ScamTrendsChart } from './ScamTrendsChart';

interface ResultsScreenProps {
  language: Language;
  isLoading: boolean;
  isTranslating?: boolean;
  error: string | null;
  result: AnalysisResult | null;
  submittedInput: SubmittedInput | null;
  familyContact: TrustedFamilyContact | null;
  history?: HistoryEntry[];
  onCancelLoading: () => void;
  onRetry: () => void;
  onCheckAnother: () => void;
  onOpenEmergency: () => void;
  onRequestFamilyContact: () => void;
  onShowToast: (message: string) => void;
  onCheckExtractedPhone: (phone: string) => void;
}

const VERDICT_PALETTE: Record<
  Verdict,
  {
    bannerBg: string;
    bannerText: string;
    surfaceBg: string;
    bodyText: string;
  }
> = {
  STOP: {
    bannerBg: '#C62828',
    bannerText: '#FFFFFF',
    surfaceBg: '#FEF2F2',
    bodyText: '#7F1D1D',
  },
  WAIT: {
    bannerBg: '#B45309',
    bannerText: '#FFFFFF',
    surfaceBg: '#FFFBEB',
    bodyText: '#78350F',
  },
  SAFE: {
    bannerBg: '#15803D',
    bannerText: '#FFFFFF',
    surfaceBg: '#ECFDF3',
    bodyText: '#14532D',
  },
};

export function triggerExternalUrl(url: string) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function ResultsScreen({
  language,
  isLoading,
  isTranslating = false,
  error,
  result,
  submittedInput,
  familyContact,
  history = [],
  onCancelLoading,
  onRetry,
  onCheckAnother,
  onOpenEmergency,
  onRequestFamilyContact,
  onShowToast,
  onCheckExtractedPhone,
}: ResultsScreenProps) {
  const t = TRANSLATIONS[language];
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const [localFlag, setLocalFlag] = useState<LocalScamFlag | null>(null);
  const [isFlagFormOpen, setIsFlagFormOpen] = useState(false);
  const [flagReasonInput, setFlagReasonInput] = useState('');

  const targetKind: FlagTargetKind | null =
    submittedInput?.type === 'phone'
      ? 'phone'
      : submittedInput?.type === 'bank'
      ? 'bank'
      : null;
  const targetValue =
    submittedInput?.type === 'phone'
      ? submittedInput.phoneNumber ?? ''
      : submittedInput?.type === 'bank'
      ? submittedInput.bankAccount ?? ''
      : '';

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

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeechError('');
    setIsFlagFormOpen(false);
    setFlagReasonInput('');
    if (targetKind && targetValue) {
      setLocalFlag(getLocalScamFlag(targetKind, targetValue, language));
    } else {
      setLocalFlag(null);
    }
  }, [result, language, targetKind, targetValue]);

  const handleToggleSpeech = () => {
    if (!result || isTranslating) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechError(t.results.speechUnsupported);
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    setSpeechError('');

    const verdictPrefix = getVerdictBanner(result, submittedInput?.type, t.results);
    const flagExplanations = result.red_flags
      .map((rf) => rf.plain_explanation)
      .join('. ');
    const stepsText = result.safe_check_steps
      .map((step, i) => `${i + 1}. ${step}`)
      .join('. ');

    const { policeCheck } = t.results;
    const policeText = isPoliceCheckMissing(result, submittedInput?.type)
      ? [
          policeCheck.title,
          result.verdict === 'STOP' ? policeCheck.stopNote : policeCheck.notSafeNote,
          policeCheck.button,
        ].join('. ')
      : '';

    const fullSpeech = [
      verdictPrefix,
      result.headline,
      result.simple_summary,
      policeText,
      flagExplanations,
      stepsText,
    ]
      .filter(Boolean)
      .join('. ');

    const utterance = new SpeechSynthesisUtterance(fullSpeech);
    configureUtteranceVoice(utterance, language);

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleSendToFamily = () => {
    if (!result) return;
    if (!familyContact || !familyContact.phone.trim()) {
      onRequestFamilyContact();
      return;
    }
    const url = buildWhatsAppShareUrl(familyContact.phone, result, language);
    triggerExternalUrl(url);
  };

  const handleCopySummary = async () => {
    if (!result) return;
    const topFlags = result.red_flags
      .slice(0, 4)
      .map((f, idx) => `${idx + 1}. ${f.plain_explanation}${f.quoted_clue ? ` (Clue: "${f.quoted_clue}")` : ''}`)
      .join('\n');
    const steps = result.safe_check_steps
      .map((s, idx) => `${idx + 1}. ${s}`)
      .join('\n');

    const summaryText = [
      `🛡️ [${result.verdict}] ${result.headline}`,
      `Category: ${result.scam_category}`,
      '',
      result.simple_summary,
      topFlags ? `\n⚠️ Warning Signs:\n${topFlags}` : '',
      steps ? `\n📋 How to Check Safely:\n${steps}` : '',
      '',
      `Checked via JagaCare (安心查)`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
    } catch {
      // clipboard fallback ignored; still show toast
    }
    onShowToast(t.results.copiedResultToast);
  };

  if (isLoading) {
    return (
      <StackedCard surfaceColor="#FFFFFF" wrapperClassName="mb-2" className="p-6 sm:p-8">
        <div className="flex flex-col items-center text-center py-4">
          <div className="w-16 h-16 rounded-full bg-[#E8F0F8] border-2 border-[#1F2933] flex items-center justify-center">
            <Loader2 className="w-9 h-9 text-[#24588F] animate-spin" strokeWidth={2.5} />
          </div>
          <h2 className="mt-5 text-[26px] font-extrabold leading-[35px] text-[#1F2933]">
            {submittedInput?.type === 'image'
              ? t.results.loadingPhotoTitle
              : t.results.loadingTitle}
          </h2>
          <p className="mt-2 text-[20px] leading-[29px] text-[#52525B] max-w-[440px]">
            {t.results.loadingSub}
          </p>
          <button
            type="button"
            onClick={onCancelLoading}
            className="mt-6 min-h-[56px] px-8 py-3 rounded-full bg-[#FFFFFF] border-2 border-[#1F2933] text-[21px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#F7F6F3] active:scale-[0.98] transition-transform"
          >
            {t.results.cancelButton}
          </button>
        </div>
      </StackedCard>
    );
  }

  if (error) {
    // Stored as a code so the message follows the chosen language.
    const problem =
      error === 'unreadable' || error === 'failed'
        ? t.results.checkProblem[submittedInput?.type === 'audio' ? 'audio' : 'image'][error]
        : null;
    return (
      <div className="rounded-[26px] bg-[#FEF2F2] border-2 border-[#C62828] p-6 text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-[#C62828] border-2 border-[#1F2933] flex items-center justify-center">
          <AlertOctagon className="w-7 h-7 text-[#FFFFFF]" strokeWidth={2.4} />
        </div>
        <h2 className="mt-4 text-[25px] font-extrabold leading-[34px] text-[#7F1D1D]">
          {problem?.title ?? t.results.errorTitle}
        </h2>
        <p className="mt-2 text-[20px] leading-[29px] text-[#7F1D1D]">
          {problem?.text ?? error}
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={onRetry}
            className="min-h-[58px] px-8 py-3 rounded-full bg-[#24588F] border-2 border-[#1F2933] text-[21px] font-bold text-[#FFFFFF] cursor-pointer hover:bg-[#1B4672] active:scale-[0.98] transition-transform"
          >
            {t.results.tryAgainButton}
          </button>
          <button
            type="button"
            onClick={onCheckAnother}
            className="min-h-[58px] px-8 py-3 rounded-full bg-[#FFFFFF] border-2 border-[#1F2933] text-[21px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#F7F6F3] active:scale-[0.98] transition-transform"
          >
            {t.results.checkAnotherButton}
          </button>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const palette = VERDICT_PALETTE[result.verdict];
  const policeCheckMissing = isPoliceCheckMissing(result, submittedInput?.type);
  const isPhoneOrBank =
    submittedInput?.type === 'phone' || submittedInput?.type === 'bank';
  const relevantPortals = detectRelevantPortals(
    result,
    language,
    submittedInput?.text ?? ''
  ).filter((p) => !(isPhoneOrBank && p.id === 'semak_mule'));

  const handleCopyAndOpen = async (url: string, toastText: string) => {
    const valueToCopy = targetValue.trim();
    if (valueToCopy) {
      try {
        await navigator.clipboard.writeText(valueToCopy);
      } catch {
        // clipboard fallback ignored; still notify and open portal
      }
    }
    onShowToast(toastText);
    triggerExternalUrl(url);
  };

  const handleSaveLocalFlag = () => {
    if (!targetKind || !targetValue) return;
    const saved = saveLocalScamFlag(
      targetKind,
      targetValue,
      flagReasonInput.trim() || t.results.markScamQuickReasons[0]
    );
    setLocalFlag(saved);
    setIsFlagFormOpen(false);
    setFlagReasonInput('');
    onShowToast(t.results.markScamSavedToast);
  };

  const handleRemoveLocalFlag = () => {
    if (!targetKind || !targetValue) return;
    removeLocalScamFlag(targetKind, targetValue);
    setLocalFlag(getLocalScamFlag(targetKind, targetValue));
    onShowToast(t.results.removeLocalFlagToast);
  };

  const VerdictIcon =
    result.verdict === 'STOP'
      ? AlertOctagon
      : result.verdict === 'WAIT'
      ? AlertTriangle
      : CheckCircle2;

  return (
    <div className="flex flex-col gap-6">
      {isTranslating && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-full bg-[#E8F0F8] border-2 border-[#1F2933] px-5 py-3 flex items-center justify-center gap-3 text-[19px] font-extrabold text-[#1F2933]"
        >
          <Loader2 className="w-5 h-5 text-[#24588F] animate-spin shrink-0" strokeWidth={2.6} />
          <span>{t.results.translatingBanner}</span>
        </div>
      )}

      {/* 1. Media Preview (if image, audio, phone, or bank) */}
      {submittedInput?.type === 'image' && submittedInput.imageUrl && (
        <div className="rounded-[24px] bg-[#FFFFFF] border-2 border-[#1F2933] p-3 flex justify-center">
          <img
            src={submittedInput.imageUrl}
            alt={submittedInput.fileName || 'Uploaded screenshot'}
            className="max-h-[180px] w-auto rounded-[16px] border-[1.5px] border-[#1F2933] object-contain"
          />
        </div>
      )}

      {submittedInput?.type === 'image' && !submittedInput.imageUrl && submittedInput.fileName && (
        <div className="rounded-full bg-[#E8F0F8] border-[1.8px] border-[#1F2933] px-5 py-3 flex items-center gap-3">
          <Camera className="w-6 h-6 text-[#24588F] shrink-0" strokeWidth={2.3} />
          <span className="text-[19px] font-bold min-w-0 text-[#1F2933] line-clamp-2 break-words">
            {t.results.checkingImagePrefix} {submittedInput.fileName}
          </span>
        </div>
      )}

      {submittedInput?.type === 'audio' && submittedInput.fileName && (
        <div className="rounded-full bg-[#E8F0F8] border-[1.8px] border-[#1F2933] px-5 py-3 flex items-center gap-3">
          <FileAudio className="w-6 h-6 text-[#24588F] shrink-0" strokeWidth={2.3} />
          <span className="text-[19px] font-bold min-w-0 text-[#1F2933] line-clamp-2 break-words">
            {t.results.checkingAudioPrefix} {submittedInput.fileName}
          </span>
        </div>
      )}

      {submittedInput?.type === 'phone' && submittedInput.phoneNumber && (
        <div className="rounded-full bg-[#E8F0F8] border-[1.8px] border-[#1F2933] px-5 py-3 flex items-center gap-3">
          <Phone className="w-6 h-6 text-[#24588F] shrink-0" strokeWidth={2.3} />
          <span className="text-[19px] font-bold min-w-0 text-[#1F2933] line-clamp-2 break-words tabular-nums">
            {t.results.checkingPhonePrefix} {submittedInput.phoneNumber}
          </span>
        </div>
      )}

      {submittedInput?.type === 'bank' && submittedInput.bankAccount && (
        <div className="rounded-full bg-[#E8F0F8] border-[1.8px] border-[#1F2933] px-5 py-3 flex items-center gap-3">
          <Landmark className="w-6 h-6 text-[#24588F] shrink-0" strokeWidth={2.3} />
          <span className="text-[19px] font-bold min-w-0 text-[#1F2933] line-clamp-2 break-words tabular-nums">
            {t.results.checkingBankPrefix} {submittedInput.bankAccount}
            {submittedInput.bankName ? ` (${submittedInput.bankName})` : ''}
          </span>
        </div>
      )}

      {/* 2. Stacked Verdict Banner Card */}
      <StackedCard surfaceColor={palette.surfaceBg} wrapperClassName="mb-2">
        <div
          className="px-6 py-4 border-b-2 border-[#1F2933] flex items-center gap-3"
          style={{ backgroundColor: palette.bannerBg, color: palette.bannerText }}
        >
          <VerdictIcon className="w-7 h-7 shrink-0" strokeWidth={2.5} />
          <p className="text-[21px] sm:text-[22px] font-extrabold leading-[29px]">
            {getVerdictBanner(result, submittedInput?.type, t.results)}
          </p>
        </div>

        <div className="p-6">
          <span className="inline-flex items-center min-h-[36px] px-4 py-1 rounded-full bg-[#FFFFFF] border-[1.6px] border-[#1F2933] text-[18px] font-bold text-[#1F2933]">
            {result.scam_category}
          </span>

          <h2
            className="mt-3 text-[26px] sm:text-[28px] font-extrabold leading-[35px] text-balance"
            style={{ color: palette.bodyText }}
          >
            {result.headline}
          </h2>

          <p
            className="mt-2.5 text-[20px] sm:text-[21px] font-medium leading-[30px]"
            style={{ color: palette.bodyText }}
          >
            {result.simple_summary}
          </p>

          {/* Local Device Flag Warning Badge */}
          {localFlag && (
            <div className="mt-4 rounded-[20px] bg-[#FEF2F2] border-2 border-[#C62828] p-4">
              <p className="text-[19px] sm:text-[20px] font-extrabold text-[#7F1D1D]">
                {t.results.localFlagBadgeTitle}
              </p>
              {localFlag.reason && (
                <p className="mt-1 text-[18px] leading-[26px] font-medium text-[#7F1D1D]">
                  {localFlag.reason}
                </p>
              )}
              {localFlag.source === 'device' && (
                <button
                  type="button"
                  onClick={handleRemoveLocalFlag}
                  className="mt-2.5 inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border-[1.6px] border-[#1F2933] text-[16px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#F7F6F3]"
                >
                  {t.results.removeLocalFlagButton}
                </button>
              )}
            </div>
          )}

          {/* Live PenipuMY Database Summary Badge Box (only shown when live database responded) */}
          {result.phone_lookup?.available && (
            <div className="mt-4 rounded-[20px] bg-[#FFFFFF] border-[1.8px] border-[#1F2933] p-4">
              <p className="text-[18px] font-extrabold text-[#1F2933]">
                {t.results.dbSummaryTitle}
              </p>

              <div className="mt-2.5 flex flex-wrap gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.6px] border-[#1F2933] text-[18px] font-bold tabular-nums ${
                    result.phone_lookup.police_report_count > 0
                      ? 'bg-[#FEE2E2] text-[#7F1D1D]'
                      : 'bg-[#F7F6F3] text-[#1F2933]'
                  }`}
                >
                  <span>{t.results.dbPoliceReports}</span>
                  <span>
                    {isPoliceCheckPending(result.phone_lookup)
                      ? t.results.dbNotCheckedYet
                      : result.phone_lookup.police_report_count}
                  </span>
                </span>

                {(() => {
                  const communityCount =
                    result.phone_lookup.verified_report_count +
                    result.phone_lookup.unverified_report_count;
                  return (
                    <span
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.6px] border-[#1F2933] text-[18px] font-bold tabular-nums ${
                        communityCount > 0
                          ? 'bg-[#FEF3C7] text-[#78350F]'
                          : 'bg-[#F7F6F3] text-[#1F2933]'
                      }`}
                    >
                      <span>{t.results.dbCommunityReports}</span>
                      <span>{communityCount}</span>
                    </span>
                  );
                })()}

                {result.phone_lookup.business_tier === 'compromised' && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.6px] border-[#1F2933] bg-[#FEE2E2] text-[18px] font-bold text-[#7F1D1D]">
                    <span>{t.results.dbCompromisedBadge}</span>
                    {result.phone_lookup.business_name && (
                      <span>({result.phone_lookup.business_name})</span>
                    )}
                  </span>
                )}

                {result.phone_lookup.business_tier === 'verified_spoofing' && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.6px] border-[#1F2933] bg-[#FFFBEB] text-[18px] font-bold text-[#78350F]">
                    <span>{t.results.dbSpoofingBadge}</span>
                    {result.phone_lookup.business_name && (
                      <span>({result.phone_lookup.business_name})</span>
                    )}
                  </span>
                )}
              </div>

              {isPoliceCheckPending(result.phone_lookup) && (
                <p className="mt-2.5 text-[20px] leading-[29px] text-[#78350F] font-bold">
                  {t.results.dbPolicePendingNote}
                </p>
              )}

              {!isPoliceCheckPending(result.phone_lookup) &&
                result.phone_lookup.police_report_count === 0 &&
                result.phone_lookup.verified_report_count === 0 &&
                result.phone_lookup.unverified_report_count === 0 &&
                !result.phone_lookup.fraud &&
                !result.phone_lookup.spam &&
                result.phone_lookup.business_tier !== 'verified_spoofing' &&
                result.phone_lookup.business_tier !== 'compromised' && (
                  <p className="mt-2.5 text-[18px] leading-[26px] text-[#52525B] font-medium">
                    {t.results.dbZeroReportsNote}
                  </p>
                )}
            </div>
          )}

          {/* Live PenipuMY Bank Database Summary Badge Box */}
          {result.bank_lookup?.available && (
            <div className="mt-4 rounded-[20px] bg-[#FFFFFF] border-[1.8px] border-[#1F2933] p-4">
              <p className="text-[18px] font-extrabold text-[#1F2933]">
                {t.results.dbSummaryTitle}
              </p>

              <div className="mt-2.5 flex flex-wrap gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.6px] border-[#1F2933] text-[18px] font-bold tabular-nums ${
                    result.bank_lookup.police_report_count > 0
                      ? 'bg-[#FEE2E2] text-[#7F1D1D]'
                      : 'bg-[#F7F6F3] text-[#1F2933]'
                  }`}
                >
                  <span>{t.results.dbPoliceReports}</span>
                  <span>
                    {isPoliceCheckPending(result.bank_lookup)
                      ? t.results.dbNotCheckedYet
                      : result.bank_lookup.police_report_count}
                  </span>
                </span>

                {(() => {
                  const communityCount =
                    result.bank_lookup.verified_report_count +
                    result.bank_lookup.unverified_report_count;
                  return (
                    <span
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.6px] border-[#1F2933] text-[18px] font-bold tabular-nums ${
                        communityCount > 0
                          ? 'bg-[#FEF3C7] text-[#78350F]'
                          : 'bg-[#F7F6F3] text-[#1F2933]'
                      }`}
                    >
                      <span>{t.results.dbCommunityReports}</span>
                      <span>{communityCount}</span>
                    </span>
                  );
                })()}

                {result.bank_lookup.bnm_alert && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.6px] border-[#1F2933] bg-[#FEE2E2] text-[18px] font-bold text-[#7F1D1D]">
                    <span>{t.results.dbBnmAlert}</span>
                    <span>{t.results.dbBnmYes}</span>
                  </span>
                )}
              </div>

              {isPoliceCheckPending(result.bank_lookup) && (
                <p className="mt-2.5 text-[20px] leading-[29px] text-[#78350F] font-bold">
                  {t.results.dbPolicePendingNote}
                </p>
              )}

              {!isPoliceCheckPending(result.bank_lookup) &&
                result.bank_lookup.police_report_count === 0 &&
                result.bank_lookup.verified_report_count === 0 &&
                result.bank_lookup.unverified_report_count === 0 &&
                !result.bank_lookup.fraud &&
                !result.bank_lookup.bnm_alert && (
                  <p className="mt-2.5 text-[18px] leading-[26px] text-[#52525B] font-medium">
                    {t.results.dbZeroReportsNote}
                  </p>
                )}
            </div>
          )}
        </div>
      </StackedCard>

      {/* No police answer: say so, and show how to check on Semak Mule */}
      {policeCheckMissing && targetKind && targetValue && (
        <PoliceCheckCard
          kind={targetKind}
          value={normalizeFlagKey(targetKind, targetValue)}
          isStop={result.verdict === 'STOP'}
          text={t.results.policeCheck}
          onCopied={() => onShowToast(t.results.copiedSemakMuleToast)}
        />
      )}

      {/* 3. Read This Aloud / Stop Reading Pill Button */}
      <div>
        <button
          type="button"
          onClick={handleToggleSpeech}
          disabled={isTranslating}
          className={`w-full min-h-[60px] px-6 py-3 rounded-full border-2 border-[#1F2933] flex items-center justify-center gap-3 text-[22px] font-bold cursor-pointer active:scale-[0.99] transition-transform disabled:opacity-60 disabled:cursor-not-allowed ${
            isSpeaking
              ? 'bg-[#C62828] text-[#FFFFFF] hover:bg-[#A61E1E]'
              : 'bg-[#24588F] text-[#FFFFFF] hover:bg-[#1B4672]'
          }`}
        >
          {isSpeaking ? (
            <>
              <Square className="w-5 h-5 fill-current shrink-0" />
              <span>{t.results.stopReadingButton}</span>
            </>
          ) : (
            <>
              <Volume2 className="w-6 h-6 shrink-0" strokeWidth={2.4} />
              <span>{t.results.readAloudButton}</span>
            </>
          )}
        </button>

        {speechError && (
          <p className="mt-2 text-[18px] font-semibold text-[#7F1D1D] text-center">
            {speechError}
          </p>
        )}
      </div>

      {/* Extracted Phone Number Shortcut (for text, screenshots, or audio) */}
      {(() => {
        if (submittedInput?.type === 'phone' || submittedInput?.type === 'bank') return null;
        const fromModel = result.extracted_phone_numbers ?? [];
        const fromText = extractPhoneNumbers(submittedInput?.text ?? '');
        const merged: string[] = [];
        const seen = new Set<string>();
        for (const num of [...fromModel, ...fromText]) {
          const digits = num.replace(/\D/g, '');
          if (digits.length >= 7 && !seen.has(digits)) {
            seen.add(digits);
            merged.push(num);
          }
        }
        if (merged.length === 0) return null;
        return (
          <section className="rounded-[24px] bg-[#ECFDF3] border-2 border-[#1F2933] p-5">
            <p className="text-[20px] font-extrabold text-[#14532D] mb-3">
              {t.results.extractedNumberTitle}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {merged.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => onCheckExtractedPhone(num)}
                  className="min-h-[50px] px-5 py-2.5 rounded-full bg-[#24588F] border-[1.8px] border-[#1F2933] inline-flex items-center gap-2 text-[19px] font-bold text-[#FFFFFF] cursor-pointer hover:bg-[#1B4672] active:scale-[0.98] transition-transform tabular-nums"
                >
                  <span>
                    {t.results.checkExtractedButtonPrefix} {num}
                  </span>
                </button>
              ))}
            </div>
          </section>
        );
      })()}

      {/* 4. Why This Looks Risky / What We Checked Card */}
      {result.red_flags.length > 0 && (
        <section className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#1F2933] p-6">
          <h3 className="text-[23px] font-extrabold leading-[31px] text-[#1F2933]">
            {result.verdict === 'SAFE'
              ? t.results.whatCheckedTitle
              : t.results.whyRiskyTitle}
          </h3>

          <ul className="mt-4 space-y-4">
            {result.red_flags.map((flag, idx) => (
              <li key={idx} className="space-y-2">
                {flag.quoted_clue && (
                  <div
                    className={`rounded-[16px] border-[1.6px] border-[#1F2933] px-4 py-3 text-[19px] font-bold leading-[27px] break-words ${
                      result.verdict === 'SAFE'
                        ? 'bg-[#ECFDF3] text-[#14532D]'
                        : result.verdict === 'WAIT'
                        ? 'bg-[#FFFBEB] text-[#78350F]'
                        : 'bg-[#FEF2F2] text-[#7F1D1D]'
                    }`}
                  >
                    “{flag.quoted_clue}”
                  </div>
                )}
                <p className="flex items-start gap-2.5 text-[20px] leading-[29px] text-[#1F2933]">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 w-2.5 h-2.5 rounded-full bg-[#1F2933] shrink-0"
                  />
                  <span>{flag.plain_explanation}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 5. How to Check Safely Before Acting Card */}
      <section className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#1F2933] p-6">
        <h3 className="text-[23px] font-extrabold leading-[31px] text-[#1F2933]">
          {t.results.safeStepsTitle}
        </h3>

        <ol className="mt-4 space-y-4">
          {result.safe_check_steps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3.5">
              <span className="w-[34px] h-[34px] rounded-full bg-[#24588F] border-[1.8px] border-[#1F2933] flex items-center justify-center text-[19px] font-extrabold text-[#FFFFFF] shrink-0 mt-0.5 tabular-nums">
                {idx + 1}
              </span>
              <span className="text-[20px] sm:text-[21px] leading-[30px] text-[#1F2933]">
                {step}
              </span>
            </li>
          ))}
        </ol>

        {isPhoneOrBank && targetValue && (
          <div className="mt-6 pt-5 border-t-[1.5px] border-[#1F2933]/15 space-y-3">
            {!policeCheckMissing && (
              <button
                type="button"
                onClick={() =>
                  handleCopyAndOpen(
                    'https://semakmule.rmp.gov.my/',
                    t.results.copiedSemakMuleToast
                  )
                }
                className="w-full min-h-[58px] px-5 py-3 rounded-full bg-[#E8F0F8] border-2 border-[#1F2933] flex items-center justify-center gap-2 text-[20px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#D8E5F2] active:scale-[0.99] transition-transform text-center"
              >
                <Clipboard className="w-5 h-5 text-[#24588F] shrink-0" strokeWidth={2.5} />
                <span>{t.results.copySemakMuleButton}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                handleCopyAndOpen(
                  'https://penipu.my/',
                  t.results.copiedPenipuMyToast
                )
              }
              className="w-full min-h-[58px] px-5 py-3 rounded-full bg-[#F7F6F3] border-2 border-[#1F2933] flex items-center justify-center gap-2 text-[20px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#ECEAE4] active:scale-[0.99] transition-transform text-center"
            >
              <Clipboard className="w-5 h-5 text-[#24588F] shrink-0" strokeWidth={2.5} />
              <span>{t.results.copyPenipuMyButton}</span>
            </button>

            {submittedInput?.type === 'phone' && (
              <a
                href="https://www.truecaller.com/scam-checker"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[54px] px-5 py-3 rounded-full bg-[#FFFFFF] border-[1.8px] border-[#1F2933] flex items-center justify-center gap-2 text-[19px] font-bold text-[#1F2933] hover:bg-[#F7F6F3] active:scale-[0.99] transition-transform text-center"
              >
                <span>{t.results.truecallerButton}</span>
                <ExternalLink className="w-4 h-4 text-[#24588F] shrink-0" strokeWidth={2.5} />
              </a>
            )}
          </div>
        )}

        {relevantPortals.length > 0 && (
          <div className="mt-6 pt-5 border-t-[1.5px] border-[#1F2933]/15">
            <p className="text-[19px] font-bold text-[#52525B] mb-3">
              {t.results.portalsTitle}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {relevantPortals.map((portal) => (
                <a
                  key={portal.id}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[50px] px-5 py-2.5 rounded-full bg-[#E8F0F8] border-[1.8px] border-[#1F2933] inline-flex items-center gap-2 text-[18px] sm:text-[19px] font-bold text-[#1F2933] hover:bg-[#D8E5F2] active:scale-[0.98] transition-transform"
                >
                  <span>{portal.label}</span>
                  <ExternalLink className="w-4 h-4 text-[#24588F] shrink-0" strokeWidth={2.5} />
                </a>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Copy Result Summary Button */}
      <button
        type="button"
        onClick={handleCopySummary}
        className="w-full min-h-[60px] px-6 py-3.5 rounded-full bg-[#E8F0F8] border-2 border-[#1F2933] flex items-center justify-center gap-3 text-[21px] sm:text-[22px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#D8E5F2] active:scale-[0.99] transition-transform"
      >
        <Clipboard className="w-5 h-5 text-[#24588F] shrink-0" strokeWidth={2.5} />
        <span>{t.results.copyResultButton}</span>
      </button>

      {/* 6. Send to Family to Double-Check */}
      <button
        type="button"
        onClick={handleSendToFamily}
        className="w-full min-h-[60px] px-6 py-3.5 rounded-full bg-[#24588F] border-2 border-[#1F2933] flex items-center justify-center gap-3 text-[21px] sm:text-[22px] font-bold text-[#FFFFFF] cursor-pointer hover:bg-[#1B4672] active:scale-[0.99] transition-transform"
      >
        <Share2 className="w-5 h-5 shrink-0" strokeWidth={2.5} />
        <span>{t.results.sendToFamilyButton}</span>
      </button>

      {/* 7. Footer Actions */}
      <div className="flex flex-col gap-4 pt-1">
        <button
          type="button"
          onClick={onCheckAnother}
          className="w-full min-h-[58px] px-6 py-3 rounded-full bg-[#FFFFFF] border-2 border-[#1F2933] flex items-center justify-center gap-2.5 text-[21px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#F7F6F3] active:scale-[0.99] transition-transform"
        >
          <RotateCcw className="w-5 h-5 shrink-0" strokeWidth={2.4} />
          <span>{t.results.checkAnotherButton}</span>
        </button>

        {(result.verdict === 'STOP' || result.verdict === 'WAIT') && (
          <button
            type="button"
            onClick={onOpenEmergency}
            className="w-full min-h-[68px] px-6 py-3.5 rounded-full bg-[#FEF2F2] border-[2.2px] border-[#C62828] flex items-center justify-center gap-3 text-[21px] font-extrabold text-[#C62828] cursor-pointer hover:bg-[#fee2e2] active:scale-[0.99] transition-transform"
          >
            <ShieldAlert className="w-6 h-6 shrink-0" strokeWidth={2.5} />
            <span>{t.results.emergencyButton}</span>
          </button>
        )}

        {/* Subtle Local "Warn Others (Save Locally)" Option for Phone / Bank results */}
        {isPhoneOrBank && targetValue && !localFlag && (
          <div className="pt-1">
            {!isFlagFormOpen ? (
              <button
                type="button"
                onClick={() => {
                  setFlagReasonInput(t.results.markScamQuickReasons[0]);
                  setIsFlagFormOpen(true);
                }}
                className="w-full min-h-[52px] px-5 py-2.5 rounded-full bg-[#F7F6F3] border-[1.8px] border-[#1F2933] flex items-center justify-center gap-2 text-[19px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#E8F0F8] active:scale-[0.99] transition-transform"
              >
                <span>{t.results.markAsScamButton}</span>
              </button>
            ) : (
              <div className="rounded-[24px] bg-[#FFFFFF] border-2 border-[#1F2933] p-5 space-y-3.5">
                <p className="text-[20px] font-extrabold text-[#1F2933]">
                  {t.results.markScamCardTitle}
                </p>

                <div className="flex flex-wrap gap-2">
                  {t.results.markScamQuickReasons.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setFlagReasonInput(preset)}
                      className={`min-h-[42px] px-3.5 py-1.5 rounded-full border-[1.6px] border-[#1F2933] text-[17px] font-bold cursor-pointer transition-colors ${
                        flagReasonInput === preset
                          ? 'bg-[#24588F] text-[#FFFFFF]'
                          : 'bg-[#E8F0F8] text-[#1F2933] hover:bg-[#D8E5F2]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={flagReasonInput}
                  onChange={(e) => setFlagReasonInput(e.target.value)}
                  placeholder={t.results.markScamReasonPlaceholder}
                  className="w-full min-h-[52px] px-4 py-2.5 rounded-full bg-[#F7F6F3] border-[1.8px] border-[#1F2933] text-[19px] text-[#1F2933] placeholder:text-[#52525B]"
                />

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleSaveLocalFlag}
                    className="flex-1 min-w-[180px] min-h-[52px] px-5 py-2.5 rounded-full bg-[#24588F] border-2 border-[#1F2933] text-[19px] font-extrabold text-[#FFFFFF] cursor-pointer hover:bg-[#1B4672] active:scale-[0.98] transition-transform"
                  >
                    {t.results.markScamSaveButton}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFlagFormOpen(false)}
                    className="min-h-[52px] px-5 py-2.5 rounded-full bg-[#FFFFFF] border-[1.8px] border-[#1F2933] text-[19px] font-bold text-[#1F2933] cursor-pointer hover:bg-[#F7F6F3]"
                  >
                    {t.results.markScamCancelButton}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 8. Footer: Scam Detection Trends D3 Chart */}
      <ScamTrendsChart history={history} language={language} />
    </div>
  );
}
