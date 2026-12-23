export type Language = 'en' | 'ms' | 'zh';

export type Screen = 'home' | 'check' | 'results' | 'emergency' | 'practice' | 'me' | 'alerts';

export type Verdict = 'STOP' | 'WAIT' | 'SAFE';

export interface RedFlag {
  quoted_clue: string;
  plain_explanation: string;
}

export type ClaimedIdentity =
  | 'bank'
  | 'police_gov'
  | 'courier'
  | 'family'
  | 'seller'
  | 'not_sure';

export interface PhoneLookupSummary {
  available: boolean;
  police_report_count: number;
  verified_report_count: number;
  unverified_report_count: number;
  spam: boolean;
  fraud: boolean;
  police_report_status?: string;
  business_tier?: string;
  business_name?: string;
  spoofing_report_count?: number;
  reason?: string;
}

export interface BankLookupSummary {
  available: boolean;
  police_report_count: number;
  verified_report_count: number;
  unverified_report_count: number;
  fraud: boolean;
  bnm_alert: boolean;
  bank_name?: string;
  holder_name?: string;
  police_report_status?: string;
  reason?: string;
}

/** The parts of a result that are written in the user's language. */
export interface ResultCopy {
  headline: string;
  scam_category: string;
  simple_summary: string;
  red_flags: RedFlag[];
  safe_check_steps: string[];
  family_share_summary: string;
}

export interface AnalysisResult extends ResultCopy {
  verdict: Verdict;
  extracted_phone_numbers?: string[];
  phone_lookup?: PhoneLookupSummary;
  bank_lookup?: BankLookupSummary;
  /** Photo checks come back in all three languages, so switching language needs no new check. */
  translations?: Record<Language, ResultCopy>;
}

export interface TrustedFamilyContact {
  name: string;
  phone: string;
}

export interface SubmittedInput {
  type: 'text' | 'image' | 'audio' | 'phone' | 'bank';
  text?: string;
  imageUrl?: string;
  fileName?: string;
  rawFile?: File;
  phoneNumber?: string;
  bankAccount?: string;
  bankName?: string;
  claimedIdentity?: ClaimedIdentity;
}

export interface HistoryEntry {
  id: string;
  checkedAt: number;
  language: Language;
  inputType: 'text' | 'image' | 'audio' | 'phone' | 'bank';
  inputPreview: string;
  fullText?: string;
  phoneNumber?: string;
  bankAccount?: string;
  bankName?: string;
  claimedIdentity?: ClaimedIdentity;
  result: AnalysisResult;
}

export type EmergencyScenario = 'money' | 'apk' | 'otp';
