import { classifyScamTrend, type ScamTrendKey } from './scamTrends';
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
}

const emptyCounts = (): UsageCounts => ({
  since: Date.now(),
  verdicts: { STOP: 0, WAIT: 0, SAFE: 0 },
  types: {},
  familyShares: 0,
  adviceShares: 0,
  rescueOpens: 0,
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
    c.verdicts[entry.result.verdict] += 1;
    if (entry.result.verdict === 'SAFE') return;
    const type = classifyScamTrend(entry);
    c.types[type] = (c.types[type] ?? 0) + 1;
  });
}

export const countUse = (what: 'familyShares' | 'adviceShares' | 'rescueOpens') =>
  update((c) => {
    c[what] += 1;
  });

/** Start again from zero, for example after a training session. */
export const resetUsageCounts = () => update((c) => Object.assign(c, emptyCounts()));
