import { describe, expect, it } from 'vitest';
import { CHASE_LINES, EVENT_LINES, ROBERT_REPLIES } from '../config/banter';
import { MUST_HAVE_WEIGHT, createLinePicker } from './banter';
import { mulberry32 } from './rng';

describe('createLinePicker', () => {
  it('never says the same line twice in a row', () => {
    const next = createLinePicker(CHASE_LINES, mulberry32(7));
    let prev = '';
    for (let i = 0; i < 1000; i++) {
      const line = next();
      expect(line).not.toBe(prev);
      prev = line;
    }
  });

  it('says every line, and must-haves more often', () => {
    const next = createLinePicker(CHASE_LINES, mulberry32(1));
    const bagSize = CHASE_LINES.reduce((n, l) => n + (l.mustHave ? MUST_HAVE_WEIGHT : 1), 0);
    const counts = new Map<string, number>();
    for (let i = 0; i < bagSize * 10; i++) {
      const line = next();
      counts.set(line, (counts.get(line) ?? 0) + 1);
    }
    for (const l of CHASE_LINES) expect(counts.get(l.text)).toBeGreaterThan(0);
    expect(counts.get('Did you merge that PR?')).toBeGreaterThan(counts.get('Quick sync?')!);
  });

  it('includes all of the must-have lines', () => {
    const must = CHASE_LINES.filter((l) => l.mustHave).map((l) => l.text);
    expect(must).toEqual([
      'Did you run replay checks?',
      'Did you merge that PR?',
      'Turn your cameras on',
      'Is it a good morning?',
      "I'm hungry",
    ]);
  });
});

describe('ROBERT_REPLIES', () => {
  it('only replies to lines Hunter actually says (catches typos)', () => {
    const hunterSays = new Set<string>([
      ...CHASE_LINES.map((l) => l.text),
      ...Object.values(EVENT_LINES).flat(),
    ]);
    for (const line of Object.keys(ROBERT_REPLIES)) expect(hunterSays).toContain(line);
  });

  it('has a reply for every event line Hunter says', () => {
    const events = Object.entries(EVENT_LINES).filter(([key]) => key !== 'caught');
    for (const [, lines] of events) {
      for (const line of lines) expect(ROBERT_REPLIES[line]?.length, line).toBeGreaterThan(0);
    }
  });

  it('has a reply for every must-have line', () => {
    for (const l of CHASE_LINES.filter((l) => l.mustHave)) {
      expect(ROBERT_REPLIES[l.text]?.length).toBeGreaterThan(0);
    }
  });
});
