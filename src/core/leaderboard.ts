/** One finished run on the leaderboard. */
export interface ScoreEntry {
  name: string;
  score: number;
  distance: number;
  seed?: string;
  createdAt?: string;
}

export const NAME_MAX = 16;

/** Trims, collapses spaces, drops control characters and caps the length. */
export function sanitizeName(raw: string): string {
  return raw
    .replace(/\p{Cc}/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, NAME_MAX);
}

/** Case-insensitive key so "robert" and "Robert" are the same player. */
export function nameKey(name: string): string {
  return sanitizeName(name).toLowerCase();
}

function better(a: ScoreEntry, b: ScoreEntry): number {
  return (
    b.score - a.score ||
    b.distance - a.distance ||
    (a.createdAt ?? '').localeCompare(b.createdAt ?? '')
  );
}

/** Each player's best run, best first. */
export function topEntries(entries: readonly ScoreEntry[], limit = 10): ScoreEntry[] {
  const best = new Map<string, ScoreEntry>();
  for (const e of entries) {
    const key = nameKey(e.name);
    if (!key) continue;
    const current = best.get(key);
    if (!current || better(e, current) < 0) best.set(key, e);
  }
  return [...best.values()].sort(better).slice(0, limit);
}

/** 1-based place of a player among everyone's best runs, or null if they have none. */
export function rankOf(entries: readonly ScoreEntry[], name: string): number | null {
  const key = nameKey(name);
  const index = topEntries(entries, Infinity).findIndex((e) => nameKey(e.name) === key);
  return index < 0 ? null : index + 1;
}
