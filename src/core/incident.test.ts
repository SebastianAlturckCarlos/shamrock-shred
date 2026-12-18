import { describe, expect, it } from 'vitest';
import { ACTION_ITEMS } from '../config/incident';
import { buildIncident, createRunStats, formatDuration, severityFor } from './incident';
import { mulberry32 } from './rng';

describe('incident ticket', () => {
  it('formats durations as minutes and seconds', () => {
    expect(formatDuration(0)).toBe('0m 00s');
    expect(formatDuration(102.9)).toBe('1m 42s');
  });

  it('escalates severity the longer the outage lasts', () => {
    expect(severityFor(30)).toBe('SEV-3');
    expect(severityFor(90)).toBe('SEV-2');
    expect(severityFor(200)).toBe('SEV-1');
  });

  it('gives the same run the same ticket number', () => {
    const stats = { ...createRunStats(), seconds: 95, distance: 1234 };
    const a = buildIncident(stats, 42, ACTION_ITEMS, mulberry32(1));
    const b = buildIncident(stats, 42, ACTION_ITEMS, mulberry32(2));
    expect(a.id).toBe(b.id);
    expect(a.id).toMatch(/^INC-\d{4}$/);
    expect(a.severity).toBe('SEV-2');
  });

  it('lists three different action items', () => {
    const report = buildIncident(createRunStats(), 1, ACTION_ITEMS, mulberry32(3));
    expect(report.actionItems).toHaveLength(3);
    expect(new Set(report.actionItems).size).toBe(3);
  });
});
