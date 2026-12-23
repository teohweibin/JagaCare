import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type {
  AnalysisResult,
  ClaimedIdentity,
  HistoryEntry,
  Language,
  Screen,
  SubmittedInput,
  TrustedFamilyContact,
} from './types';
import { TRANSLATIONS } from './i18n/translations';
import { ALERTS_VERSION } from './i18n/layout';
import { countCheck, countUse, startSession } from './utils/usageCounts';
import { getSessionDay, isSessionLink, needsFirstQuiz } from './utils/session';
import { SessionScreen } from './components/SessionScreen';
import {
  buildHijackWarningUrl,
  buildWhatsAppShareUrl,
  countDigits,
} from './utils/formatters';
import { analyzeDemo, translateDemo } from './utils/demoAnalysis';
import type { LiveLookup } from './utils/demoAnalysis';
import { checkContent } from './utils/contentCheck';
import { BackgroundShapes } from './components/BackgroundShapes';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import type { CheckTab } from './components/HomeScreen';
import { CheckScreen } from './components/CheckScreen';
import { MeScreen } from './components/MeScreen';
import { AlertsScreen } from './components/AlertsScreen';
import { BottomNav } from './components/BottomNav';
import { ResultsScreen, triggerExternalUrl } from './components/ResultsScreen';
import { EmergencyScreen } from './components/EmergencyScreen';
import { PracticeScreen } from './components/PracticeScreen';
import { FamilyModal } from './components/FamilyModal';
import { OnboardingGuide } from './components/OnboardingGuide';

const STORAGE_LANG_KEY = 'jagacare_language';
const STORAGE_FAMILY_NAME = 'trustedFamilyName';
const STORAGE_FAMILY_PHONE = 'trustedFamilyPhone';
const STORAGE_HISTORY_KEY = 'jagacare_check_history';
const STORAGE_ALERTS_SEEN = 'jagacare_alerts_seen';
const MAX_HISTORY_ITEMS = 25;

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'ms' || saved === 'zh') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function getInitialHasNewAlerts(): boolean {
  try {
    return localStorage.getItem(STORAGE_ALERTS_SEEN) !== ALERTS_VERSION;
  } catch {
    return false;
  }
}

function getInitialFamilyContact(): TrustedFamilyContact | null {
  try {
    const name = localStorage.getItem(STORAGE_FAMILY_NAME) || '';
    const phone = localStorage.getItem(STORAGE_FAMILY_PHONE) || '';
    if (name.trim() && phone.trim()) {
      return { name: name.trim(), phone: phone.trim() };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function getInitialHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is HistoryEntry =>
          Boolean(
            item &&
              typeof item.id === 'string' &&
              typeof item.checkedAt === 'number' &&
              item.result &&
              typeof item.result.verdict === 'string' &&
              typeof item.result.headline === 'string'
          )
      )
      .slice(0, MAX_HISTORY_ITEMS);
  } catch {
    return [];
  }
}

// Ask our own /api route (a Vercel function that holds the PenipuMY key) for live scam reports.
// Any failure (no key, offline, local Vite dev without functions) falls back to the local rules.
async function fetchLiveLookup(input: SubmittedInput, signal: AbortSignal): Promise<LiveLookup> {
  const kind = input.type === 'phone' ? 'phone' : input.type === 'bank' ? 'bank' : null;
  const value = kind === 'phone' ? input.phoneNumber : input.bankAccount;
  if (!kind || !value) return {};
  try {
    const res = await fetch(`/api/check-${kind}?q=${encodeURIComponent(value)}`, {
      signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok || !(res.headers.get('content-type') || '').includes('application/json')) return {};
    const data = await res.json();
    return data && data.available === true ? { [kind]: data } : {};
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    return {};
  }
}

function buildInputPreview(input: SubmittedInput): string {
  if (input.type === 'text') {
    const collapsed = (input.text ?? '').replace(/\s+/g, ' ').trim();
    if (collapsed.length <= 100) return collapsed;
    return `${collapsed.slice(0, 100)}…`;
  }
  if (input.type === 'phone') {
    return input.phoneNumber || '';
  }
  if (input.type === 'bank') {
    return input.bankName
      ? `${input.bankAccount || ''} (${input.bankName})`
      : input.bankAccount || '';
  }
  return input.fileName || input.type;
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [screen, setScreen] = useState<Screen>('home');
  const [checkTab, setCheckTab] = useState<CheckTab>('message');
  const [hasNewAlerts, setHasNewAlerts] = useState(getInitialHasNewAlerts);
  const [textInput, setTextInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [bankAccountInput, setBankAccountInput] = useState('');
  const [bankNameInput, setBankNameInput] = useState('');
  const [bankError, setBankError] = useState('');
  const [claimedIdentity, setClaimedIdentity] = useState<ClaimedIdentity>('not_sure');

  const [familyContact, setFamilyContact] = useState<TrustedFamilyContact | null>(
    getInitialFamilyContact
  );
  const [isFamilyModalOpen, setIsFamilyModalOpen] = useState(false);
  const [pendingShareAction, setPendingShareAction] = useState<
    'none' | 'result' | 'hijack'
  >('none');
  const [toastMessage, setToastMessage] = useState('');

  const [submittedInput, setSubmittedInput] = useState<SubmittedInput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [resultLang, setResultLang] = useState<Language>(language);
  const [history, setHistory] = useState<HistoryEntry[]>(getInitialHistory);
  // This public demo always starts each fresh page visit with its guide.
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(true);

  // Community sessions only: the first quiz comes before the rest of the app.
  const [isSessionStarting, setIsSessionStarting] = useState(needsFirstQuiz);

  // This phone did its first quiz earlier, so only mark today as the session day.
  useEffect(() => {
    if (isSessionLink() && !getSessionDay() && !needsFirstQuiz()) startSession();
  }, []);

  const abortControllerRef = useRef<AbortController | null>(null);
  const translateAbortRef = useRef<AbortController | null>(null);
  const translateSeqRef = useRef(0);
  const resultCacheRef = useRef<Partial<Record<Language, AnalysisResult>>>({});
  const objectUrlRef = useRef<string | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  const hasResultRef = useRef(false);
  hasResultRef.current = Boolean(analysisResult || analysisError);

  const t = TRANSLATIONS[language];

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimeoutRef.current) {
      window.clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 4000);
  }, []);

  const cleanupObjectUrl = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, []);

  // Lets screen readers use the right voice, and picks the right text size per language.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    return () => {
      cleanupObjectUrl();
      abortControllerRef.current?.abort();
      translateAbortRef.current?.abort();
      if (toastTimeoutRef.current) {
        window.clearTimeout(toastTimeoutRef.current);
      }
    };
  }, [cleanupObjectUrl]);

  const stopChecking = useCallback(() => {
    abortControllerRef.current?.abort();
    translateAbortRef.current?.abort();
    setIsLoading(false);
    setIsTranslating(false);
  }, []);

  // Every screen, home included, has its own browser history entry, so the phone's back button and
  // our own Back button do the same thing.
  const screenRef = useRef<Screen>('home');
  screenRef.current = screen;

  useEffect(() => {
    window.history.replaceState({ screen: 'home' }, '');
    const handlePopState = (event: PopStateEvent) => {
      const target = (event.state as { screen?: Screen } | null)?.screen ?? 'home';
      if (target !== 'results') stopChecking();
      // Only go back to Results if there is still a result to show.
      setScreen(target === 'results' && !hasResultRef.current ? 'home' : target);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [stopChecking]);

  const navigateTo = useCallback((nextScreen: Screen) => {
    if (screenRef.current !== nextScreen) {
      window.history.pushState({ screen: nextScreen }, '');
    }
    setScreen(nextScreen);
    window.scrollTo({ top: 0 });
  }, []);

  const handleMenu = useCallback(
    (nextScreen: 'home' | 'me' | 'alerts') => {
      stopChecking();
      navigateTo(nextScreen);
      if (nextScreen !== 'alerts') return;
      setHasNewAlerts(false);
      try {
        localStorage.setItem(STORAGE_ALERTS_SEEN, ALERTS_VERSION);
      } catch {
        // ignore storage errors
      }
    },
    [navigateTo, stopChecking]
  );

  const handleOpenEmergency = () => {
    countUse('rescueOpens');
    navigateTo('emergency');
  };

  const handleBack = () => window.history.back();
  const handleBackHome = () => handleMenu('home');

  const handleSelectLanguage = (lang: Language) => {
    setLanguage(lang);
    setInputError('');
    setPhoneError('');
    setBankError('');

    // If the user picked one of the preset example texts and hasn't edited it,
    // swap the preset text into the newly selected language seamlessly.
    const trimmed = textInput.trim();
    if (trimmed) {
      for (const sourceLang of ['en', 'ms', 'zh'] as const) {
        const matchedIdx = TRANSLATIONS[sourceLang].home.examples.findIndex(
          (ex) => ex.text.trim() === trimmed
        );
        if (matchedIdx !== -1) {
          const nextExample = TRANSLATIONS[lang].home.examples[matchedIdx];
          if (nextExample) {
            setTextInput(nextExample.text);
          }
          break;
        }
      }
    }

    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  };

  const runAnalysis = useCallback(
    async (input: SubmittedInput, langOverride?: Language) => {
      abortControllerRef.current?.abort();
      translateAbortRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      resultCacheRef.current = {};
      setIsTranslating(false);
      setSubmittedInput(input);
      setAnalysisError(null);
      setAnalysisResult(null);
      setIsLoading(true);
      navigateTo('results');

      try {
        const activeLang = langOverride ?? language;
        const [parsedResult] = await Promise.all([
          input.type === 'phone' || input.type === 'bank'
            ? fetchLiveLookup(input, controller.signal).then((lookup) =>
                analyzeDemo(input, activeLang, lookup)
              )
            : checkContent(input, activeLang, controller.signal),
          new Promise<void>((resolve, reject) => {
            const timeout = window.setTimeout(resolve, 650);
            controller.signal.addEventListener('abort', () => {
              window.clearTimeout(timeout);
              reject(new DOMException('Cancelled', 'AbortError'));
            }, { once: true });
          }),
        ]);
        if (controller.signal.aborted) return;
        resultCacheRef.current = { [activeLang]: parsedResult };
        setResultLang(activeLang);
        setAnalysisResult(parsedResult);

        const newEntry: HistoryEntry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          checkedAt: Date.now(),
          language: activeLang,
          inputType: input.type,
          inputPreview: buildInputPreview(input),
          fullText: input.type === 'text' ? (input.text ?? '').slice(0, 2000) : undefined,
          phoneNumber: input.type === 'phone' ? input.phoneNumber : undefined,
          bankAccount: input.type === 'bank' ? input.bankAccount : undefined,
          bankName: input.type === 'bank' ? input.bankName : undefined,
          claimedIdentity:
            input.type === 'phone' || input.type === 'bank'
              ? input.claimedIdentity
              : undefined,
          result: parsedResult,
        };

        // The built-in example messages are for trying the app, so they do not count as real use.
        const isExample = Object.values(TRANSLATIONS).some((copy) =>
          copy.home.examples.some((example) => example.text.trim() === input.text?.trim())
        );
        if (!isExample) countCheck(newEntry);

        setHistory((prev) => {
          const updated = [newEntry, ...prev].slice(0, MAX_HISTORY_ITEMS);
          try {
            localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(updated));
          } catch {
            // ignore storage errors
          }
          return updated;
        });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to check this message right now. Please try again.';
        setAnalysisError(message);
      } finally {
        if (abortControllerRef.current === controller) {
          setIsLoading(false);
        }
      }
    },
    [language, navigateTo]
  );

  const handleCheckText = () => {
    const trimmed = textInput.trim();
    if (!trimmed) {
      setInputError(t.home.emptyTextError);
      return;
    }
    setInputError('');
    cleanupObjectUrl();
    runAnalysis({ type: 'text', text: trimmed });
  };

  const handleCheckPhone = () => {
    const trimmed = phoneInput.trim();
    if (!trimmed) {
      setPhoneError(t.home.phoneEmptyError);
      return;
    }
    if (countDigits(trimmed) < 7) {
      setPhoneError(t.home.phoneInvalidError);
      return;
    }
    setPhoneError('');
    cleanupObjectUrl();
    runAnalysis({
      type: 'phone',
      phoneNumber: trimmed,
      claimedIdentity,
    });
  };

  const handleCheckBank = () => {
    const trimmed = bankAccountInput.trim();
    if (!trimmed) {
      setBankError(t.home.bankEmptyError);
      return;
    }
    if (countDigits(trimmed) < 8) {
      setBankError(t.home.bankInvalidError);
      return;
    }
    setBankError('');
    cleanupObjectUrl();
    runAnalysis({
      type: 'bank',
      bankAccount: trimmed,
      bankName: bankNameInput.trim() || undefined,
      claimedIdentity,
    });
  };

  const handleUseExtractedPhone = (phone: string) => {
    abortControllerRef.current?.abort();
    setIsLoading(false);
    setPhoneInput(phone);
    setPhoneError('');
    setCheckTab('phone');
    navigateTo('check');
  };

  const handleUploadImage = (file: File) => {
    cleanupObjectUrl();
    const previewUrl = URL.createObjectURL(file);
    objectUrlRef.current = previewUrl;
    runAnalysis({
      type: 'image',
      imageUrl: previewUrl,
      fileName: file.name,
      rawFile: file,
    });
  };

  const handleUploadAudio = (file: File) => {
    cleanupObjectUrl();
    runAnalysis({
      type: 'audio',
      fileName: file.name,
      rawFile: file,
    });
  };

  const handleRetry = () => {
    if (submittedInput) {
      runAnalysis(submittedInput);
    } else {
      handleBackHome();
    }
  };

  const handleSelectHistory = (entry: HistoryEntry) => {
    abortControllerRef.current?.abort();
    translateAbortRef.current?.abort();
    cleanupObjectUrl();
    setIsLoading(false);
    setIsTranslating(false);
    setAnalysisError(null);
    setSubmittedInput({
      type: entry.inputType,
      text: entry.fullText ?? (entry.inputType === 'text' ? entry.inputPreview : undefined),
      fileName:
        entry.inputType === 'image' || entry.inputType === 'audio'
          ? entry.inputPreview
          : undefined,
      phoneNumber:
        entry.inputType === 'phone'
          ? entry.phoneNumber ?? entry.inputPreview
          : undefined,
      bankAccount:
        entry.inputType === 'bank'
          ? entry.bankAccount ?? entry.inputPreview
          : undefined,
      bankName: entry.inputType === 'bank' ? entry.bankName : undefined,
      claimedIdentity: entry.claimedIdentity,
    });
    resultCacheRef.current = { [entry.language]: entry.result };
    setResultLang(entry.language);
    setAnalysisResult(entry.result);
    navigateTo('results');
  };

  // Automatically translate the active result whenever the user switches UI language
  useEffect(() => {
    if (screen !== 'results' || isLoading || !analysisResult) return;
    if (resultLang === language) {
      setIsTranslating(false);
      return;
    }

    const cached = resultCacheRef.current[language];
    if (cached) {
      translateAbortRef.current?.abort();
      setIsTranslating(false);
      setAnalysisResult(cached);
      setResultLang(language);
      return;
    }

    translateAbortRef.current?.abort();
    const controller = new AbortController();
    translateAbortRef.current = controller;
    const seq = ++translateSeqRef.current;
    const sourceResult = resultCacheRef.current[resultLang] || analysisResult;
    const targetLanguage = language;

    setIsTranslating(true);

    Promise.resolve(translateDemo(sourceResult, targetLanguage))
      .then((translated) => {
        if (controller.signal.aborted || translateSeqRef.current !== seq) return;
        resultCacheRef.current[targetLanguage] = translated;
        setAnalysisResult(translated);
        setResultLang(targetLanguage);
        setIsTranslating(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (translateSeqRef.current !== seq) return;
        setIsTranslating(false);
        showToast(TRANSLATIONS[targetLanguage].results.translateErrorToast);
      });
  }, [screen, isLoading, analysisResult, resultLang, language, showToast]);

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_HISTORY_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const handleCloseOnboarding = () => {
    setIsOnboardingOpen(false);
  };

  const handleSaveFamilyFromOnboarding = (contact: TrustedFamilyContact) => {
    setFamilyContact(contact);
    try {
      localStorage.setItem(STORAGE_FAMILY_NAME, contact.name);
      localStorage.setItem(STORAGE_FAMILY_PHONE, contact.phone);
    } catch {
      // ignore storage errors
    }
    setIsOnboardingOpen(false);
    showToast(t.familyModal.savedToast);
  };

  const handleSaveFamilyContact = (contact: TrustedFamilyContact) => {
    setFamilyContact(contact);
    try {
      localStorage.setItem(STORAGE_FAMILY_NAME, contact.name);
      localStorage.setItem(STORAGE_FAMILY_PHONE, contact.phone);
    } catch {
      // ignore storage errors
    }
    setIsFamilyModalOpen(false);

    if (pendingShareAction === 'result' && analysisResult) {
      setPendingShareAction('none');
      showToast(t.familyModal.sharedToast);
      countUse('familyShares');
      const url = buildWhatsAppShareUrl(contact.phone, analysisResult, language);
      triggerExternalUrl(url);
    } else if (pendingShareAction === 'hijack') {
      setPendingShareAction('none');
      showToast(t.familyModal.sharedToast);
      countUse('familyShares');
      const url = buildHijackWarningUrl(contact.phone, language);
      triggerExternalUrl(url);
    } else {
      setPendingShareAction('none');
      showToast(t.familyModal.savedToast);
    }
  };

  if (isSessionStarting) {
    return (
      <div className="min-h-screen text-[#1F2933] mx-auto max-w-[680px] px-4 pt-6 pb-10">
        <SessionScreen
          language={language}
          onSelectLanguage={handleSelectLanguage}
          onDone={() => {
            startSession();
            setIsSessionStarting(false);
            window.scrollTo({ top: 0 });
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-[#1F2933] relative">
      <BackgroundShapes />

      <div className="relative z-10 mx-auto max-w-[680px] px-4 pb-[136px]">
        <Header
          screen={screen}
          language={language}
          onBack={handleBack}
          onSelectLanguage={handleSelectLanguage}
          onOpenFamilyModal={() => {
            setPendingShareAction('none');
            setIsFamilyModalOpen(true);
          }}
          onOpenGuide={() => setIsOnboardingOpen(true)}
        />

        <main className="mt-2">
          {screen === 'home' && (
            <HomeScreen
              language={language}
              onUploadImage={handleUploadImage}
              onOpenCheck={(tab) => {
                setCheckTab(tab);
                navigateTo('check');
              }}
              onOpenEmergency={handleOpenEmergency}
              onOpenAlerts={() => handleMenu('alerts')}
            />
          )}

          {screen === 'check' && (
            <CheckScreen
              language={language}
              activeTab={checkTab}
              textInput={textInput}
              inputError={inputError}
              phoneInput={phoneInput}
              phoneError={phoneError}
              bankAccountInput={bankAccountInput}
              bankNameInput={bankNameInput}
              bankError={bankError}
              claimedIdentity={claimedIdentity}
              onChangeText={setTextInput}
              onSetError={setInputError}
              onChangePhone={setPhoneInput}
              onSetPhoneError={setPhoneError}
              onChangeBankAccount={setBankAccountInput}
              onChangeBankName={setBankNameInput}
              onSetBankError={setBankError}
              onChangeClaimedIdentity={setClaimedIdentity}
              onCheckText={handleCheckText}
              onCheckPhone={handleCheckPhone}
              onCheckBank={handleCheckBank}
              onUseExtractedPhone={handleUseExtractedPhone}
              onUploadAudio={handleUploadAudio}
            />
          )}

          {screen === 'me' && (
            <MeScreen
              language={language}
              familyContact={familyContact}
              history={history}
              onOpenFamilyModal={() => {
                setPendingShareAction('none');
                setIsFamilyModalOpen(true);
              }}
              onSelectLanguage={handleSelectLanguage}
              onSelectHistory={handleSelectHistory}
              onClearHistory={handleClearHistory}
            />
          )}

          {screen === 'alerts' && (
            <AlertsScreen language={language} onOpenPractice={() => navigateTo('practice')} />
          )}

          {screen === 'results' && (
            <ResultsScreen
              language={language}
              isLoading={isLoading}
              isTranslating={isTranslating}
              error={analysisError}
              result={analysisResult}
              submittedInput={submittedInput}
              familyContact={familyContact}
              history={history}
              onCancelLoading={handleBack}
              onRetry={handleRetry}
              onCheckAnother={handleBackHome}
              onOpenEmergency={handleOpenEmergency}
              onRequestFamilyContact={() => {
                setPendingShareAction('result');
                setIsFamilyModalOpen(true);
              }}
              onShowToast={showToast}
              onCheckExtractedPhone={handleUseExtractedPhone}
            />
          )}

          {screen === 'practice' && <PracticeScreen language={language} />}

          {screen === 'emergency' && (
            <EmergencyScreen
              language={language}
              familyContact={familyContact}
              onRequestFamilyContact={() => {
                setPendingShareAction('hijack');
                setIsFamilyModalOpen(true);
              }}
            />
          )}
        </main>
      </div>

      <BottomNav
        screen={screen}
        language={language}
        hasNewAlerts={hasNewAlerts}
        onNavigate={handleMenu}
      />

      <FamilyModal
        isOpen={isFamilyModalOpen}
        language={language}
        initialContact={familyContact}
        onClose={() => {
          setPendingShareAction('none');
          setIsFamilyModalOpen(false);
        }}
        onSave={handleSaveFamilyContact}
      />

      <OnboardingGuide
        isOpen={isOnboardingOpen}
        language={language}
        initialContact={familyContact}
        onSelectLanguage={handleSelectLanguage}
        onSaveFamilyAndFinish={handleSaveFamilyFromOnboarding}
        onClose={handleCloseOnboarding}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[124px] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-44px)] max-w-[540px] rounded-full bg-[#24588F] border-2 border-[#1F2933] px-5 py-3.5 flex items-center gap-3 text-[19px] font-bold text-[#FFFFFF]"
        >
          <CheckCircle2 className="w-6 h-6 shrink-0" strokeWidth={2.5} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
