import type { AnalysisResult, SubmittedInput } from '../types';
import type { TranslationBundle } from '../i18n/translations';

/** PenipuMY could not finish the police check, so a count of 0 does not mean "no reports". */
export function isPoliceCheckPending(db: {
  police_report_count: number;
  police_report_status?: string;
}): boolean {
  return (
    db.police_report_count === 0 &&
    (db.police_report_status === 'queued' || db.police_report_status === 'unavailable')
  );
}

/** The headline sentence for a result, shown in the banner and read aloud. */
export function getVerdictBanner(
  result: AnalysisResult,
  inputType: SubmittedInput['type'] | undefined,
  t: TranslationBundle['results']
): string {
  const phone = inputType === 'phone' && result.phone_lookup?.available ? result.phone_lookup : null;
  const bank = inputType === 'bank' && result.bank_lookup?.available ? result.bank_lookup : null;
  const db = phone ?? bank;
  if (!db) return t.verdictBanner[result.verdict];

  const banner = phone ? t.phoneVerdictBanner : t.bankVerdictBanner;
  if (db.police_report_count > 0 || db.verified_report_count > 0 || db.fraud || bank?.bnm_alert) {
    return banner.reportsFound;
  }
  // The remaining banners all say WAIT, so they must not replace a STOP.
  if (result.verdict === 'WAIT') {
    if (db.unverified_report_count > 0 || phone?.spam) return banner.suspiciousFound;
    if (isPoliceCheckPending(db)) return t.policeCheckPendingBanner;
    if (phone?.business_tier !== 'verified_spoofing') return banner.noReportsFound;
  }
  return t.verdictBanner[result.verdict];
}
