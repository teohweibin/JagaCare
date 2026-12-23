import { classifyScamTrend, type ScamTrendKey } from './scamTrends';
import { isSessionToday, saveSessionDay } from './session';
import type { HistoryEntry, Verdict } from '../types';

// How often JagaCare is used on this phone, for the pilot. Only numbers are kept: no messages,
// names or phone numbers. Nothing is sent anywhere unless the person shares it.
const STORAGE_KEY = 'jagacare_usage_counts';

export interface UsageCounts {
  since: number;
  verdicts: Record<Verdict, number>;
  types: Partial<Record<ScamTrendKey, number>>;
  familyShares: number;
  adviceShares: number;
  rescueOpens: number;
  /** Checks made on the day of a community session. Kept apart from real use. */
  sessionChecks: number;
}

/** Real use starts now, or tomorrow if today is a community session. */
function countingStart(): number {
  if (!isSessionToday()) return Date.now();
  const tomorrow = new Date();
  tomorrow.setHours(24, 0, 0, 0);
  return tomorrow.getTime();
}

const emptyCounts = (): UsageCounts => ({
  since: countingStart(),
  verdicts: { STOP: 0, WAIT: 0, SAFE: 0 },
  types: {},
  familyShares: 0,
  adviceShares: 0,
  rescueOpens: 0,
  sessionChecks: 0,
});

export function getUsageCounts(): UsageCounts {
  const empty = emptyCounts();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<UsageCounts> | null;
    if (!saved || typeof saved !== 'object') return empty;
    return { ...empty, ...saved, verdicts: { ...empty.verdicts, ...saved.verdicts }, types: { ...saved.types } };
  } catch {
    return empty;
  }
}

function update(change: (counts: UsageCounts) => void): void {
  const counts = getUsageCounts();
  change(counts);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
  } catch {
    // The app still works without saved counts.
  }
}

export function countCheck(entry: HistoryEntry): void {
  update((c) => {
    if (isSessionToday()) {
      c.sessionChecks += 1;
      return;
    }
    c.verdicts[entry.result.verdict] += 1;
    if (entry.result.verdict === 'SAFE') return;
    const type = classifyScamTrend(entry);
    c.types[type] = (c.types[type] ?? 0) + 1;
  });
}

export const countUse = (what: 'familyShares' | 'adviceShares' | 'rescueOpens') =>
  update((c) => {
    if (!isSessionToday()) c[what] += 1;
  });

/** Marks today as the community session. Real use from before today is kept. */
export function startSession(): void {
  saveSessionDay();
  update((c) => {
    const { STOP, WAIT, SAFE } = c.verdicts;
    if (STOP + WAIT + SAFE + c.familyShares + c.adviceShares + c.rescueOpens === 0) c.since = countingStart();
  });
}

/** Start again from zero, for example after a training session. */
export const resetUsageCounts = () => update((c) => Object.assign(c, emptyCounts()));
