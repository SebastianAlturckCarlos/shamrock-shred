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
  /** Robert lands a spin in front of Hunter (said half the time). */
  robertTrick: ['Is that in the sprint?', 'Cool, now ship it'],
  /** Shown on the game-over slip. */
  caught: [
    'Quick sync?',
    'So... about that PR.',
    "Let's grab lunch and talk ETAs",
    'Did you run replay checks?',
  ],
} as const;

/** What Robert (the developer) says. He talks with or without Hunter around. */
export const ROBERT_LINES = {
  /** Dropping in at the start of a run. */
  start: [
    "It's just a one-line change",
    'Pushing straight to prod!',
    "What's the worst that could happen?",
  ],
  /** Landing a clean spin. */
  trick: [
    'LGTM!',
    'Ship it!',
    'Zero downtime!',
    "It's not a bug, it's a feature!",
    'All tests passing!',
    'Merged!',
    'Deployed!',
    'Green build!',
    'Clean rebase!',
    'Approved by me, for me!',
  ],
  /** Starting a tailwind boost. */
  boost: ['Force push!', 'Fast-forward merge!', 'Hotfix incoming!', 'Rolling back!'],
  /** Crashing or wiping out. */
  crash: [
    "It's a known issue",
    'Must be the cache',
    'Flaky test!',
    'Worked on my machine...',
    'That was a dependency',
    'Rollback! Rollback!',
  ],
  /** Hunter hits a rock behind him. */
  hunterChipped: ['Careful, that rock is legacy code', 'Blocked!', "Ha! That's a merge conflict"],
  /** Robert gets caught (shown on the game-over screen). */
  caught: ['...can we take this offline?', 'I can explain the PR', 'In my defense, it passed CI'],
} as const;

/** Robert answers some of Hunter's lines about a second after Hunter says them. */
export const ROBERT_REPLIES: Record<string, readonly string[]> = {
  'Did you run replay checks?': ['Running them now!', 'Define "run"', 'They were green... ish'],
  'Did you merge that PR?': ["...that's the problem", 'Which one?', 'Technically, yes'],
  'Turn your cameras on': ['My camera is broken', "It's on, it's just dark", "I'm on my phone!"],
  'Is it a good morning?': ['It was!', 'Ask me after this', 'Not anymore'],
  "I'm hungry": ['Me too!', 'Then go get lunch!', 'Lunch is on me if you stop chasing'],
  'Does anyone want tea?': ['Yes please!', 'After I fix prod'],
  'Any blockers?': ['You, mainly', 'This snowball'],
  "What's the ETA?": ['Two weeks', 'Five minutes, tops'],
  'Is it deployed yet?': ["That's the problem!", 'Very deployed'],
  'Did CI pass?': ['Eventually!', 'Mostly!'],
  'Quick sync?': ["I'm a bit busy right now!", 'Can it be async?'],
  "You're on mute": ['Am I?', "Can't hear you!"],
};
