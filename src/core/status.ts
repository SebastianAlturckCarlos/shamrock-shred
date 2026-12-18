/**
 * Robert's chat status. Things that happen in the run flip it for a few seconds, then it
 * drifts back to Active. Pure logic: the scene renders it.
 */
export type StatusKind = 'active' | 'away' | 'inactive' | 'lunch' | 'meeting' | 'offline';

export type StatusTrigger =
  | 'hunterAsks' // Hunter asks Robert to do something
  | 'bugDeployed' // Robert crashes or wipes out
  | 'supportIssue' // Robert gets bogged down in a drift or flag
  | 'paused'
  | 'caught';

export interface StatusInfo {
  kind: StatusKind;
  label: string;
  /** The little event line under the status, e.g. "Bug deployed to prod". */
  reason: string;
  /** How long it lasts in seconds, or null until something else changes it. */
  seconds: number | null;
}

export const STATUS_FOR: Record<StatusTrigger, StatusInfo> = {
  hunterAsks: { kind: 'away', label: 'Away', reason: 'Hunter needs something', seconds: 3.5 },
  bugDeployed: { kind: 'inactive', label: 'Inactive', reason: 'Bug deployed to prod', seconds: 4 },
  supportIssue: { kind: 'lunch', label: 'Out to lunch', reason: 'New support ticket', seconds: 4 },
  paused: { kind: 'meeting', label: 'In a meeting', reason: 'Back in 5', seconds: null },
  caught: { kind: 'offline', label: 'Offline', reason: 'Pulled into a quick sync', seconds: null },
};

export const ACTIVE: StatusInfo = { kind: 'active', label: 'Active', reason: '', seconds: null };

export interface Status {
  info: StatusInfo;
  /** Time (seconds, any clock) when it reverts to Active, or null. */
  until: number | null;
  /** Previous status, restored when a timeless status (like paused) is cleared. */
  previous: { info: StatusInfo; until: number | null } | null;
}

export function createStatus(): Status {
  return { info: ACTIVE, until: null, previous: null };
}

export function setStatus(s: Status, trigger: StatusTrigger, now: number): void {
  const info = STATUS_FOR[trigger];
  if (info.seconds === null && s.info.seconds !== null) {
    s.previous = { info: s.info, until: s.until };
  }
  s.info = info;
  s.until = info.seconds === null ? null : now + info.seconds;
}

/** Ends a timeless status such as "In a meeting", restoring what was there before. */
export function clearStatus(s: Status, now: number): void {
  const prev = s.previous;
  s.previous = null;
  if (prev && (prev.until === null || prev.until > now)) {
    s.info = prev.info;
    s.until = prev.until;
  } else {
    s.info = ACTIVE;
    s.until = null;
  }
}

/** The status to show right now (expired statuses fall back to Active). */
export function currentStatus(s: Status, now: number): StatusInfo {
  if (s.until !== null && now >= s.until) {
    s.info = ACTIVE;
    s.until = null;
  }
  return s.info;
}
