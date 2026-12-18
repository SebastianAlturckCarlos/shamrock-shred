import { sanitizeName, type ScoreEntry } from '../core/leaderboard';

/** Where scores live. Shared (Supabase) for everyone, or local to this browser. */
export interface LeaderboardStore {
  readonly shared: boolean;
  list(): Promise<ScoreEntry[]>;
  submit(entry: ScoreEntry): Promise<void>;
}

interface Row {
  name: string;
  score: number;
  distance: number;
  seed: string | null;
  created_at: string;
}

/** Talks to the Supabase REST API directly; no SDK needed for one table. */
class SupabaseStore implements LeaderboardStore {
  readonly shared = true;
  private headers: Record<string, string>;

  constructor(
    private url: string,
    key: string,
  ) {
    this.headers = { apikey: key, Authorization: `Bearer ${key}` };
  }

  async list(): Promise<ScoreEntry[]> {
    const res = await fetch(
      `${this.url}/rest/v1/scores?select=name,score,distance,seed,created_at&order=score.desc&limit=200`,
      { headers: this.headers },
    );
    if (!res.ok) throw new Error(`Leaderboard load failed (${res.status})`);
    const rows = (await res.json()) as Row[];
    return rows.map((r) => ({
      name: r.name,
      score: r.score,
      distance: r.distance,
      seed: r.seed ?? undefined,
      createdAt: r.created_at,
    }));
  }

  async submit(entry: ScoreEntry): Promise<void> {
    const res = await fetch(`${this.url}/rest/v1/scores`, {
      method: 'POST',
      headers: { ...this.headers, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({
        name: sanitizeName(entry.name),
        score: Math.max(0, Math.floor(entry.score)),
        distance: Math.max(0, Math.floor(entry.distance)),
        seed: entry.seed?.slice(0, 32) ?? null,
      }),
    });
    if (!res.ok) throw new Error(`Score submit failed (${res.status})`);
  }
}

/** Fallback when no backend is configured: scores stay in this browser. */
class LocalStore implements LeaderboardStore {
  readonly shared = false;
  private key = 'shamrock-shred:scores';

  async list(): Promise<ScoreEntry[]> {
    try {
      return JSON.parse(localStorage.getItem(this.key) ?? '[]') as ScoreEntry[];
    } catch {
      return [];
    }
  }

  async submit(entry: ScoreEntry): Promise<void> {
    const all = await this.list();
    all.push({ ...entry, name: sanitizeName(entry.name), createdAt: new Date().toISOString() });
    all.sort((a, b) => b.score - a.score);
    localStorage.setItem(this.key, JSON.stringify(all.slice(0, 200)));
  }
}

export function createLeaderboardStore(): LeaderboardStore {
  const url = import.meta.env.VITE_SUPABASE_URL?.replace(/\/+$/, '');
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  return url && key ? new SupabaseStore(url, key) : new LocalStore();
}
