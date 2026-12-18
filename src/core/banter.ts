import type { Rng } from './rng';

export interface Line {
  text: string;
  mustHave?: boolean;
}

/** How many times more often a must-have line is drawn than a regular one. */
export const MUST_HAVE_WEIGHT = 3;

/**
 * Draws lines from a weighted bag: must-haves go in MUST_HAVE_WEIGHT times, and the bag is
 * shuffled and emptied before it refills. Lines repeat fairly, never twice in a row, and every
 * must-have shows up early.
 */
export function createLinePicker(lines: readonly Line[], rng: Rng): () => string {
  if (lines.length === 0) throw new Error('createLinePicker needs at least one line');
  let bag: string[] = [];
  let last: string | null = null;

  const refill = () => {
    bag = lines.flatMap((l) => Array<string>(l.mustHave ? MUST_HAVE_WEIGHT : 1).fill(l.text));
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [bag[i], bag[j]] = [bag[j]!, bag[i]!];
    }
  };

  const lastDifferent = () => {
    for (let i = bag.length - 1; i >= 0; i--) if (bag[i] !== last) return i;
    return -1;
  };

  return () => {
    if (bag.length === 0) refill();
    let index = lastDifferent();
    if (index < 0) {
      // Only copies of the line just said are left: top the bag up so we can pick another.
      const leftovers = bag;
      refill();
      bag.push(...leftovers);
      index = lastDifferent();
    }
    const [text] = bag.splice(Math.max(0, index), 1);
    last = text!;
    return last;
  };
}

/** Picks one entry from a list. */
export function pickOne<T>(items: readonly T[], rng: Rng): T {
  return items[Math.floor(rng() * items.length)]!;
}
