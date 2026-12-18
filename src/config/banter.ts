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

/** What Robert (the developer) says. He talks with or without Hunter around, and he's a bit snarky. */
export const ROBERT_LINES = {
  /** Dropping in at the start of a run. */
  start: [
    "It's just a one-line change",
    'Pushing straight to prod!',
    "What's the worst that could happen?",
    'Code review is for people who make mistakes',
    'Friday deploy, baby!',
    "I'll write the tests later. Probably.",
    'Who needs staging?',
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
    'Put THAT in my performance review',
    'Senior engineer energy',
    'Story points: zero. Style points: infinite.',
    "Can't page me if you can't catch me",
    'Did you see that, or were you in a meeting?',
    'Add that to the sprint demo',
    "That's what peak velocity looks like",
  ],
  /** Starting a tailwind boost. */
  boost: [
    'Force push!',
    'Fast-forward merge!',
    'Hotfix incoming!',
    'Rolling back!',
    "I'm out of office!",
    'Setting my status to away',
    "Bye! Let's circle back never!",
    'Skipping the pipeline!',
  ],
  /** Crashing or wiping out. */
  crash: [
    "It's a known issue",
    'Must be the cache',
    'Flaky test!',
    'Worked on my machine...',
    'That was a dependency',
    'Rollback! Rollback!',
    "That tree wasn't in the requirements",
    "Who approved that tree's PR?",
    "That's a product problem",
    "Pretty sure that's infra's fault",
    'I meant to do that',
    'Works in staging...',
  ],
  /** Hunter hits a rock behind him. */
  hunterChipped: [
    'Careful, that rock is legacy code',
    'Blocked!',
    "Ha! That's a merge conflict",
    'Sounds like a you problem',
    'Should have read the docs',
    'Have you tried turning it off and on again?',
    'Did YOU run replay checks?',
  ],
  /** Robert gets caught (shown on the game-over screen). */
  caught: [
    '...can we take this offline?',
    'I can explain the PR',
    'In my defense, it passed CI',
    'Technically, you approved it',
    'This feels like a calendar invite',
    "Fine. But I'm putting this in the retro.",
  ],
} as const;

/** Robert answers some of Hunter's lines about a second after Hunter says them. */
export const ROBERT_REPLIES: Record<string, readonly string[]> = {
  'Did you run replay checks?': [
    'Running them now!',
    'Define "run"',
    'They were green... ish',
    'Did YOU?',
    'They run themselves, right?',
  ],
  'Did you merge that PR?': [
    "...that's the problem",
    'Which one?',
    'Technically, yes',
    'You approved it!',
    'Yes. You are welcome.',
  ],
  'Turn your cameras on': [
    'My camera is broken',
    "It's on, it's just dark",
    "I'm on my phone!",
    'My camera is in a meeting',
    "It's on. This is just my face.",
  ],
  'Is it a good morning?': [
    'It was!',
    'Ask me after this',
    'Not anymore',
    "It's 4 p.m.",
    'It was until you showed up',
  ],
  "I'm hungry": [
    'Me too!',
    'Then go get lunch!',
    'Lunch is on me if you stop chasing',
    'Then stop chasing me and eat!',
    'Have you tried a snack?',
  ],
  'Does anyone want tea?': ['Yes please!', 'After I fix prod', 'Is this a bribe?'],
  'Any blockers?': ['You, mainly', 'This snowball', 'You. You are the blocker.'],
  "What's the ETA?": ['Two weeks', 'Five minutes, tops', 'Same as last sprint'],
  'Is it deployed yet?': ["That's the problem!", 'Very deployed', 'Extremely deployed'],
  'Did CI pass?': ['Eventually!', 'Mostly!', 'Define "pass"'],
  'Quick sync?': ["I'm a bit busy right now!", 'Can it be async?', 'Is it ever quick?'],
  "You're on mute": ['Am I?', "Can't hear you!", 'On purpose'],
  'Got a sec?': ['Nope!', 'Check my calendar'],
  'Can you hop on a call?': ['My Wi-Fi is down', "I'm literally on a mountain"],
  'Did you write tests for that?': ['The users are the tests', 'In spirit'],
  'Works on your machine?': ['Then ship my machine!', 'Flawlessly'],
  'How many story points is that?': ['Yes', 'All of them'],
  'Is this a five-minute fix?': ['Everything is a five-minute fix', 'Five dev-minutes'],
  'Who approved this PR?': ['You did', 'The bot did'],
  'Did you update the docs?': ['The code IS the docs', "What's a doc?"],
  'Can we hotfix it?': ["That's how we got here!"],
};
