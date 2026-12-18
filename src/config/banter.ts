/**
 * What Hunter (the manager) shouts at Robert (the developer) during the chase.
 * Add, edit or remove lines freely; `mustHave` lines come up about three times as often.
 */
export interface BanterLine {
  text: string;
  mustHave?: boolean;
}

/** Shouted every few seconds while Hunter is chasing. */
export const CHASE_LINES: BanterLine[] = [
  // Must-haves.
  { text: 'Did you run replay checks?', mustHave: true },
  { text: 'Did you merge that PR?', mustHave: true },
  { text: 'Turn your cameras on', mustHave: true },
  { text: 'Is it a good morning?', mustHave: true },
  { text: "I'm hungry", mustHave: true },

  // Status and estimates.
  { text: "What's the ETA?" },
  { text: 'Is it deployed yet?' },
  { text: 'Are we still on track for the release?' },
  { text: 'Is this a five-minute fix?' },
  { text: 'How many story points is that?' },
  { text: 'Can you update the ticket?' },
  { text: 'Is that in this sprint?' },

  // Meetings.
  { text: 'Quick sync?' },
  { text: 'Got a sec?' },
  { text: 'Can you hop on a call?' },
  { text: 'Can you share your screen?' },
  { text: "You're on mute" },
  { text: 'Any blockers?' },
  { text: "Let's take this offline" },
  { text: "Let's circle back on that" },
  { text: 'Add it to the retro' },
  { text: 'Can you demo it Friday?' },

  // Code and process.
  { text: 'Did CI pass?' },
  { text: 'Did you write tests for that?' },
  { text: 'Did you rebase on master?' },
  { text: 'Who approved this PR?' },
  { text: 'Did you check the logs?' },
  { text: 'Any nondeterminism errors?' },
  { text: 'Did you patch the workflow?' },
  { text: 'Did you update the docs?' },
  { text: 'Ping me when it merges' },
  { text: 'Can we hotfix it?' },
  { text: 'Works on your machine?' },
  { text: 'Is that behind a feature flag?' },
  { text: "Who's on call?" },
  { text: 'Is prod okay?' },

  // Hunger.
  { text: 'Anyone ordering lunch?' },
  { text: 'Does anyone want tea?' },
];

/** Context lines that interrupt the rotation when something happens. */
export const EVENT_LINES = {
  /** Hunter appears on screen. */
  spawn: ['Hey Robert, got a sec?', 'Robert! Quick question!'],
  /** Robert wipes out while being chased. */
  robertCrash: ['Any blockers?', "That's a P1", 'Write that up in the postmortem'],
  /** Hunter smashes into a rock. */
  hunterChipped: ["Let's take this offline", 'Who put that rock in prod?', "I'll circle back"],
  /** Robert lands a spin in front of Hunter. */
  robertTrick: ['Is that in the sprint?', 'Cool, now ship it'],
  /** Shown on the game-over slip. */
  caught: [
    'Quick sync?',
    'So... about that PR.',
    "Let's grab lunch and talk ETAs",
    'Did you run replay checks?',
  ],
} as const;
