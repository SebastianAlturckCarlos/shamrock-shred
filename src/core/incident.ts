import { hash3, type Rng } from './rng';

/** What happened during a run, counted by the scene. */
export interface RunStats {
  seconds: number;
  distance: number;
  tricks: number;
  bugsDeployed: number;
  supportTickets: number;
  teaBreaks: number;
}

export function createRunStats(): RunStats {
  return { seconds: 0, distance: 0, tricks: 0, bugsDeployed: 0, supportTickets: 0, teaBreaks: 0 };
}

export type Severity = 'SEV-1' | 'SEV-2' | 'SEV-3';

export interface IncidentReport {
  id: string;
  severity: Severity;
  duration: string;
  actionItems: string[];
}

/** The longer the outage runs before Hunter catches Robert, the worse the severity. */
export function severityFor(seconds: number): Severity {
  if (seconds >= 180) return 'SEV-1';
  if (seconds >= 90) return 'SEV-2';
  return 'SEV-3';
}

export function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}m ${s.toString().padStart(2, '0')}s`;
}

/** Builds the game-over incident ticket. Same run, same ticket number. */
export function buildIncident(
  stats: RunStats,
  seed: number,
  actionItems: readonly string[],
  rng: Rng,
  count = 3,
): IncidentReport {
  const number = (hash3(seed, Math.floor(stats.distance), Math.floor(stats.seconds)) % 9000) + 1000;
  const pool = [...actionItems];
  const picked: string[] = [];
  while (picked.length < count && pool.length > 0) {
    picked.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]!);
  }
  return {
    id: `INC-${number}`,
    severity: severityFor(stats.seconds),
    duration: formatDuration(stats.seconds),
    actionItems: picked,
  };
}
