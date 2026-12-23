import { getPracticeScores } from './practiceScores';

// Session mode, for a community session with an ambassador. It opens only from a link with
// ?session=1, so everyone else sees the normal app.
const STORAGE_KEY = 'jagacare_session_day';

const dayOf = (date: Date): string =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

export const isSessionLink = (): boolean => new URLSearchParams(window.location.search).get('session') === '1';

export function getSessionDay(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Checks made on the day of the session are practice, not real use. */
export const isSessionToday = (): boolean => getSessionDay() === dayOf(new Date());

/** The first session day stays, even if the link is opened again later. */
export function saveSessionDay(): void {
  if (getSessionDay()) return;
  try {
    localStorage.setItem(STORAGE_KEY, dayOf(new Date()));
  } catch {
    // The app still works; checks then count as normal use.
  }
}

/** The first quiz comes before anything else, once on each phone. */
export const needsFirstQuiz = (): boolean =>
  isSessionLink() && !getSessionDay() && getPracticeScores().length === 0;

/** Already opened from its own Home Screen icon? */
export const isOnHomeScreen = (): boolean =>
  window.matchMedia('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;
