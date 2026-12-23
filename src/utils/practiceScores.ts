const STORAGE_KEY = 'jagacare_practice_scores';

/** Every finished practice score on this device, oldest first. */
export function getPracticeScores(): number[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((n) => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export function savePracticeScore(score: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...getPracticeScores(), score]));
  } catch {
    // Practice still works without saved scores.
  }
}
