import { useRef } from 'react';
import { Check, ClipboardPaste, Landmark, Mic, Phone, SearchCheck, X } from 'lucide-react';
import type { ClaimedIdentity, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { extractPhoneNumbers } from '../utils/formatters';
import { getLocalScamFlag } from '../utils/localFlags';
import type { CheckTab } from './HomeScreen';

interface CheckScreenProps {
  language: Language;
  activeTab: CheckTab;
  textInput: string;
  inputError: string;
  phoneInput: string;
  phoneError: string;
  bankAccountInput: string;
  bankNameInput: string;
  bankError: string;
  claimedIdentity: ClaimedIdentity;
  onChangeText: (text: string) => void;
  onSetError: (err: string) => void;
  onChangePhone: (phone: string) => void;
  onSetPhoneError: (err: string) => void;
  onChangeBankAccount: (account: string) => void;
  onChangeBankName: (bankName: string) => void;
  onSetBankError: (err: string) => void;
  onChangeClaimedIdentity: (identity: ClaimedIdentity) => void;
  onCheckText: () => void;
  onCheckPhone: () => void;
  onCheckBank: () => void;
  onUseExtractedPhone: (phone: string) => void;
  onUploadAudio: (file: File) => void;
}

const MAX_AUDIO_BYTES = 4 * 1024 * 1024; // Vercel's upload limit is 4.5 MB

const CLAIMED_OPTIONS: ClaimedIdentity[] = [
  'bank',
  'police_gov',
  'courier',
  'family',
  'seller',
  'not_sure',
];

const BANK_NAME_CHIPS = ['Maybank', 'CIMB', 'Public Bank', 'RHB', 'Hong Leong'];

/** The form behind the message, phone number and bank account tiles. */
export function CheckScreen({
  language,
  activeTab,
  textInput,
  inputError,
  phoneInput,
  phoneError,
  bankAccountInput,
  bankNameInput,
  bankError,
  claimedIdentity,
  onChangeText,
  onSetError,
  onChangePhone,
  onSetPhoneError,
  onChangeBankAccount,
  onChangeBankName,
  onSetBankError,
  onChangeClaimedIdentity,
  onCheckText,
  onCheckPhone,
  onCheckBank,
  onUseExtractedPhone,
  onUploadAudio,
}: CheckScreenProps) {
  const t = TRANSLATIONS[language];
  const audioInputRef = useRef<HTMLInputElement>(null);

  const extractedNumbers = extractPhoneNumbers(textInput);
  const phoneLocalFlag = getLocalScamFlag('phone', phoneInput, language);
  const bankLocalFlag = getLocalScamFlag('bank', bankAccountInput, language);

  const handlePaste = async () => {
    try {
      const clipText = await navigator.clipboard.readText();
      if (clipText) {
        onChangeText(clipText);
        onSetError('');
      } else {
        onSetError(t.home.clipboardError);
      }
    } catch {
      onSetError(t.home.clipboardError);
    }
  };

  const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > MAX_AUDIO_BYTES) {
      onSetError(t.home.audioTooLargeError);
      return;
    }
    onSetError('');
    onUploadAudio(file);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Action 2A: Message / Voice Note Checker Card */}
      {activeTab === 'message' && (
        <section className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#18181B] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="message-textarea"
              className="text-[20px] font-extrabold leading-[28px] text-[#18181B]"
            >
              {t.home.pasteSectionTitle}
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePaste}
                className="min-h-[48px] px-4 py-2 rounded-full bg-[#EFEAFC] border-[1.8px] border-[#18181B] flex items-center gap-2 text-[16px] font-bold text-[#18181B] cursor-pointer hover:bg-[#e4dbfa] active:scale-[0.98] transition-transform"
              >
                <ClipboardPaste className="w-4 h-4 text-[#8257E5]" strokeWidth={2.5} />
                <span>{t.home.pasteButton}</span>
              </button>

              {textInput.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onChangeText('');
                    onSetError('');
                  }}
                  aria-label={t.home.clearButton}
                  className="min-h-[48px] px-4 py-2 rounded-full bg-[#FAF5F0] border-[1.8px] border-[#18181B] flex items-center gap-1.5 text-[16px] font-bold text-[#18181B] cursor-pointer hover:bg-[#f0e8df] active:scale-[0.98] transition-transform"
                >
                  <X className="w-4 h-4" strokeWidth={2.5} />
                  <span>{t.home.clearButton}</span>
                </button>
              )}
            </div>
          </div>

          <textarea
            id="message-textarea"
            rows={4}
            value={textInput}
            onChange={(e) => {
              onChangeText(e.target.value);
              if (inputError) onSetError('');
            }}
            placeholder={t.home.textareaPlaceholder}
            className="mt-4 w-full rounded-[18px] bg-[#EFEAFC] border-[1.8px] border-[#18181B] p-4 text-[19px] leading-[28px] text-[#18181B] placeholder:text-[#52525B] resize-y"
          />

          {/* Quick Extracted Phone Number Shortcut */}
          {extractedNumbers.length > 0 && (
            <div className="mt-3 rounded-[18px] bg-[#ECFDF3] border-[1.6px] border-[#18181B] p-3.5">
              <p className="text-[16px] font-bold text-[#14532D] mb-2">
                {t.home.extractedFoundLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {extractedNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onUseExtractedPhone(num)}
                    className="min-h-[46px] px-4 py-2 rounded-full bg-[#5CE094] border-[1.6px] border-[#18181B] inline-flex items-center gap-2 text-[16px] font-bold text-[#18181B] cursor-pointer hover:bg-[#4cd386] active:scale-[0.98] transition-transform tabular-nums"
                  >
                    <Phone className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                    <span>
                      {t.home.checkExtractedPrefix} {num}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {inputError && (
            <div
              role="alert"
              className="mt-3 rounded-[18px] bg-[#FEF2F2] border-[1.8px] border-[#DC2626] px-4 py-3 text-[18px] font-semibold leading-[25px] text-[#7F1D1D]"
            >
              {inputError}
            </div>
          )}

          <div className="mt-4 space-y-3">
            <button
              type="button"
              onClick={onCheckText}
              className="w-full min-h-[60px] px-6 py-3 rounded-full bg-[#8257E5] border-2 border-[#18181B] flex items-center justify-center gap-2.5 text-[20px] font-bold text-[#FFFFFF] cursor-pointer hover:bg-[#7446dd] active:scale-[0.99] transition-transform"
            >
              <SearchCheck className="w-6 h-6 shrink-0" strokeWidth={2.4} />
              <span>{t.home.checkMessageButton}</span>
            </button>

            <div>
              <input
                ref={audioInputRef}
                type="file"
                accept="audio/*"
                onChange={handleAudioChange}
                className="sr-only"
                aria-label={t.home.uploadAudioButton}
              />
              <button
                type="button"
                onClick={() => audioInputRef.current?.click()}
                className="w-full min-h-[58px] px-6 py-3 rounded-full bg-[#FAF5F0] border-2 border-[#18181B] flex items-center justify-center gap-2.5 text-[19px] font-bold text-[#18181B] cursor-pointer hover:bg-[#f1e8df] active:scale-[0.99] transition-transform"
              >
                <Mic className="w-5 h-5 shrink-0 text-[#18181B]" strokeWidth={2.4} />
                <span>{t.home.uploadAudioButton}</span>
              </button>
            </div>
            <p className="px-2 text-[16px] leading-[23px] text-[#52525B] text-center">
              {t.home.messagePrivacy}
            </p>
          </div>

          {/* 3 Quick Example Chips */}
          <div className="mt-5 pt-4 border-t-[1.5px] border-[#18181B]/15">
            <p className="text-[16px] font-bold text-[#52525B] mb-3">
              {t.home.tryExampleLabel}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {t.home.examples.map((example) => (
                <button
                  key={example.id}
                  type="button"
                  onClick={() => {
                    onChangeText(example.text);
                    onSetError('');
                  }}
                  className="min-h-[48px] px-4 py-2 rounded-full bg-[#EFEAFC] border-[1.6px] border-[#18181B] text-[16px] font-bold text-[#18181B] cursor-pointer hover:bg-[#e1d7f9] active:scale-[0.98] transition-transform"
                >
                  {example.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Action 2B: Check Phone Number Card */}
      {activeTab === 'phone' && (
        <section
          id="phone-checker-card"
          className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#18181B] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="phone-check-input"
              className="text-[20px] font-extrabold leading-[28px] text-[#18181B]"
            >
              {t.home.phoneInputLabel}
            </label>

            {phoneInput.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onChangePhone('');
                  onSetPhoneError('');
                }}
                aria-label={t.home.clearButton}
                className="min-h-[48px] px-4 py-2 rounded-full bg-[#FAF5F0] border-[1.8px] border-[#18181B] flex items-center gap-1.5 text-[16px] font-bold text-[#18181B] cursor-pointer hover:bg-[#f0e8df] active:scale-[0.98] transition-transform"
              >
                <X className="w-4 h-4" strokeWidth={2.5} />
                <span>{t.home.clearButton}</span>
              </button>
            )}
          </div>

          <input
            id="phone-check-input"
            type="tel"
            inputMode="tel"
            value={phoneInput}
            onChange={(e) => {
              onChangePhone(e.target.value);
              if (phoneError) onSetPhoneError('');
            }}
            placeholder={t.home.phoneInputPlaceholder}
            className="mt-4 w-full min-h-[62px] px-5 py-3 rounded-full bg-[#EFEAFC] border-[1.8px] border-[#18181B] text-[20px] font-bold text-[#18181B] placeholder:text-[#52525B] placeholder:font-normal tabular-nums"
          />

          {phoneLocalFlag && (
            <div
              role="alert"
              className="mt-3 rounded-[18px] bg-[#FEF2F2] border-[1.8px] border-[#DC2626] px-4 py-3 text-[17px] font-bold leading-[24px] text-[#7F1D1D]"
            >
              <p>{t.results.localFlagBadgeTitle}</p>
              <p className="mt-0.5 text-[15px] font-medium">{phoneLocalFlag.reason}</p>
            </div>
          )}

          {phoneError && (
            <div
              role="alert"
              className="mt-3 rounded-[18px] bg-[#FEF2F2] border-[1.8px] border-[#DC2626] px-4 py-3 text-[18px] font-semibold leading-[25px] text-[#7F1D1D]"
            >
              {phoneError}
            </div>
          )}

          {/* Claimed Identity Selector Chips */}
          <div className="mt-5">
            <p className="text-[18px] font-bold text-[#18181B] mb-3">
              {t.home.claimedByLabel}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {CLAIMED_OPTIONS.map((optionKey) => {
                const isSelected = claimedIdentity === optionKey;
                return (
                  <button
                    key={optionKey}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onChangeClaimedIdentity(optionKey)}
                    className={`min-h-[48px] px-4 py-2 rounded-full border-[1.8px] border-[#18181B] inline-flex items-center gap-1.5 text-[16px] font-bold cursor-pointer transition-colors active:scale-[0.98] ${
                      isSelected
                        ? 'bg-[#8257E5] text-[#FFFFFF]'
                        : 'bg-[#EFEAFC] text-[#18181B] hover:bg-[#e1d7f9]'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 shrink-0" strokeWidth={3} />}
                    <span>{t.home.claimedOptions[optionKey]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onCheckPhone}
            className="mt-6 w-full min-h-[64px] px-6 py-3.5 rounded-full bg-[#5CE094] border-2 border-[#18181B] flex items-center justify-center gap-2.5 text-[20px] font-extrabold text-[#18181B] cursor-pointer hover:bg-[#4cd386] active:scale-[0.99] transition-transform"
          >
            <Phone className="w-6 h-6 shrink-0" strokeWidth={2.5} />
            <span>{t.home.checkPhoneButton}</span>
          </button>

          {/* Subtle Test Demo Chip */}
          <div className="mt-4 pt-4 border-t-[1.5px] border-[#18181B]/15 flex flex-wrap items-center gap-2">
            <span className="text-[15px] font-bold text-[#52525B]">
              {t.home.tryTestPhoneLabel}
            </span>
            <button
              type="button"
              onClick={() => {
                onChangePhone('011-5555 8888');
                onChangeClaimedIdentity('police_gov');
                onSetPhoneError('');
              }}
              className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-[#EFEAFC] border-[1.6px] border-[#18181B] text-[15px] font-bold text-[#18181B] cursor-pointer hover:bg-[#e1d7f9] active:scale-[0.98] transition-transform tabular-nums"
            >
              011-5555 8888
            </button>
          </div>
        </section>
      )}

      {/* Action 2C: Check Bank Account Card */}
      {activeTab === 'bank' && (
        <section
          id="bank-checker-card"
          className="rounded-[26px] bg-[#FFFFFF] border-2 border-[#18181B] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="bank-check-input"
              className="text-[20px] font-extrabold leading-[28px] text-[#18181B]"
            >
              {t.home.bankInputLabel}
            </label>

            {bankAccountInput.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onChangeBankAccount('');
                  onSetBankError('');
                }}
                aria-label={t.home.clearButton}
                className="min-h-[48px] px-4 py-2 rounded-full bg-[#FAF5F0] border-[1.8px] border-[#18181B] flex items-center gap-1.5 text-[16px] font-bold text-[#18181B] cursor-pointer hover:bg-[#f0e8df] active:scale-[0.98] transition-transform"
              >
                <X className="w-4 h-4" strokeWidth={2.5} />
                <span>{t.home.clearButton}</span>
              </button>
            )}
          </div>

          <input
            id="bank-check-input"
            type="text"
            inputMode="numeric"
            value={bankAccountInput}
            onChange={(e) => {
              onChangeBankAccount(e.target.value);
              if (bankError) onSetBankError('');
            }}
            placeholder={t.home.bankInputPlaceholder}
            className="mt-4 w-full min-h-[62px] px-5 py-3 rounded-full bg-[#EFEAFC] border-[1.8px] border-[#18181B] text-[20px] font-bold text-[#18181B] placeholder:text-[#52525B] placeholder:font-normal tabular-nums"
          />

          {bankLocalFlag && (
            <div
              role="alert"
              className="mt-3 rounded-[18px] bg-[#FEF2F2] border-[1.8px] border-[#DC2626] px-4 py-3 text-[17px] font-bold leading-[24px] text-[#7F1D1D]"
            >
              <p>{t.results.localFlagBadgeTitle}</p>
              <p className="mt-0.5 text-[15px] font-medium">{bankLocalFlag.reason}</p>
            </div>
          )}

          {bankError && (
            <div
              role="alert"
              className="mt-3 rounded-[18px] bg-[#FEF2F2] border-[1.8px] border-[#DC2626] px-4 py-3 text-[18px] font-semibold leading-[25px] text-[#7F1D1D]"
            >
              {bankError}
            </div>
          )}

          {/* Optional Bank Selector Chips */}
          <div className="mt-5">
            <p className="text-[18px] font-bold text-[#18181B] mb-3">
              {t.home.bankNameLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {BANK_NAME_CHIPS.map((bank) => {
                const isSelected = bankNameInput === bank;
                return (
                  <button
                    key={bank}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onChangeBankName(isSelected ? '' : bank)}
                    className={`min-h-[44px] px-4 py-1.5 rounded-full border-[1.8px] border-[#18181B] inline-flex items-center gap-1.5 text-[15px] font-bold cursor-pointer transition-colors active:scale-[0.98] ${
                      isSelected
                        ? 'bg-[#8257E5] text-[#FFFFFF]'
                        : 'bg-[#FAF5F0] text-[#18181B] hover:bg-[#EFEAFC]'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 shrink-0" strokeWidth={3} />}
                    <span>{bank}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Claimed Identity Selector Chips */}
          <div className="mt-5">
            <p className="text-[18px] font-bold text-[#18181B] mb-3">
              {t.home.bankClaimedByLabel}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {CLAIMED_OPTIONS.map((optionKey) => {
                const isSelected = claimedIdentity === optionKey;
                return (
                  <button
                    key={optionKey}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onChangeClaimedIdentity(optionKey)}
                    className={`min-h-[48px] px-4 py-2 rounded-full border-[1.8px] border-[#18181B] inline-flex items-center gap-1.5 text-[16px] font-bold cursor-pointer transition-colors active:scale-[0.98] ${
                      isSelected
                        ? 'bg-[#8257E5] text-[#FFFFFF]'
                        : 'bg-[#EFEAFC] text-[#18181B] hover:bg-[#e1d7f9]'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 shrink-0" strokeWidth={3} />}
                    <span>{t.home.claimedOptions[optionKey]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onCheckBank}
            className="mt-6 w-full min-h-[64px] px-6 py-3.5 rounded-full bg-[#5CE094] border-2 border-[#18181B] flex items-center justify-center gap-2.5 text-[20px] font-extrabold text-[#18181B] cursor-pointer hover:bg-[#4cd386] active:scale-[0.99] transition-transform"
          >
            <Landmark className="w-6 h-6 shrink-0" strokeWidth={2.5} />
            <span>{t.home.checkBankButton}</span>
          </button>

          {/* Subtle Test Demo Chip */}
          <div className="mt-4 pt-4 border-t-[1.5px] border-[#18181B]/15 flex flex-wrap items-center gap-2">
            <span className="text-[15px] font-bold text-[#52525B]">
              {t.home.tryTestBankLabel}
            </span>
            <button
              type="button"
              onClick={() => {
                onChangeBankAccount('1122 3344 5566');
                onChangeBankName('Maybank');
                onChangeClaimedIdentity('police_gov');
                onSetBankError('');
              }}
              className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-[#EFEAFC] border-[1.6px] border-[#18181B] text-[15px] font-bold text-[#18181B] cursor-pointer hover:bg-[#e1d7f9] active:scale-[0.98] transition-transform tabular-nums"
            >
              1122 3344 5566
            </button>
          </div>
        </section>
      )}

    </div>
  );
}
