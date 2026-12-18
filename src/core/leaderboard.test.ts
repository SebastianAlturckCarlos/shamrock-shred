import { describe, expect, it } from 'vitest';
import { NAME_MAX, rankOf, sanitizeName, topEntries, type ScoreEntry } from './leaderboard';

const e = (
  name: string,
  score: number,
  distance = score,
  createdAt = '2026-12-18',
): ScoreEntry => ({
  name,
  score,
  distance,
  createdAt,
});

describe('sanitizeName', () => {
  it('trims, collapses spaces and caps the length', () => {
    expect(sanitizeName('  Robert   the   Dev  ')).toBe('Robert the Dev');
    expect(sanitizeName('x'.repeat(40))).toHaveLength(NAME_MAX);
    expect(sanitizeName('a\u0000b\u0007c')).toBe('abc');
  });
});

describe('topEntries', () => {
  it("keeps each player's best run, best first", () => {
    const board = topEntries([
      e('Robert', 900),
      e('Hunter', 1200),
      e('robert', 1500),
      e('Ann', 300),
    ]);
    expect(board.map((b) => [b.name, b.score])).toEqual([
      ['robert', 1500],
      ['Hunter', 1200],
      ['Ann', 300],
    ]);
  });

  it('breaks ties by distance, then by who got there first', () => {
    const board = topEntries([
      e('B', 1000, 900, '2026-12-18T10:00'),
      e('A', 1000, 950, '2026-12-18T11:00'),
      e('C', 1000, 900, '2026-12-18T09:00'),
    ]);
    expect(board.map((b) => b.name)).toEqual(['A', 'C', 'B']);
  });

  it('limits the list and skips blank names', () => {
    const many = Array.from({ length: 30 }, (_, i) => e(`P${i}`, i));
    expect(topEntries([...many, e('   ', 9999)], 10)).toHaveLength(10);
    expect(topEntries([e('   ', 9999)])).toEqual([]);
  });
});

describe('rankOf', () => {
  it("finds a player's place by their best run", () => {
    const entries = [e('Robert', 900), e('Hunter', 1200), e('Robert', 1500)];
    expect(rankOf(entries, 'robert')).toBe(1);
    expect(rankOf(entries, 'Hunter')).toBe(2);
    expect(rankOf(entries, 'Nobody')).toBeNull();
  });
});
