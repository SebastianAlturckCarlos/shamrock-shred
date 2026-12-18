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
  /** Hunter's snowball rolls over a cup of tea and he stops for a sip. */
  tea: ['Ooh, tea!', 'Tea break!', 'One sec. Tea.', 'Is this oolong?'],
  /** Shown on the game-over slip. */
  caught: [
    'Quick sync?',
    'So... about that PR.',
    "Let's grab lunch and talk ETAs",
    'Did you run replay checks?',
  ],
} as const;

/**
 * Robert (the developer) only ever talks back: every line he says is an answer to something
 * Hunter just said. He's a bit snarky.
 */
export const ROBERT_REPLIES: Record<string, readonly string[]> = {
  // Must-haves.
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

  // Rotation.
  'Does anyone want tea?': ['Yes please!', 'After I fix prod', 'Is this a bribe?'],
  'Anyone ordering lunch?': ["I'm out to lunch already", 'Setting my status to lunch'],
  'Any blockers?': ['You, mainly', 'This snowball', 'You. You are the blocker.'],
  "What's the ETA?": ['Two weeks', 'Five minutes, tops', 'Same as last sprint'],
  'Is it deployed yet?': ["That's the problem!", 'Very deployed', 'Extremely deployed'],
  'Are we still on track for the release?': [
    'Define "track"',
    'The release is on track. I am on a mountain.',
  ],
  'Did CI pass?': ['Eventually!', 'Mostly!', 'Define "pass"'],
  'Quick sync?': ["I'm a bit busy right now!", 'Can it be async?', 'Is it ever quick?'],
  "You're on mute": ['Am I?', "Can't hear you!", 'On purpose'],
  'Got a sec?': ['Nope!', 'Check my calendar'],
  'Can you hop on a call?': ['My Wi-Fi is down', "I'm literally on a mountain"],
  'Can you share your screen?': ["It's just snow", 'Sharing: one (1) tree'],
  'Did you write tests for that?': [
    'The users are the tests',
    'In spirit',
    "I'll write them later. Probably.",
  ],
  'Works on your machine?': ['Then ship my machine!', 'Flawlessly'],
  'How many story points is that?': ['Yes', 'All of them'],
  'Is this a five-minute fix?': ['Everything is a five-minute fix', 'Five dev-minutes'],
  'Who approved this PR?': ['You did', 'The bot did', 'Approved by me, for me!'],
  'Did you update the docs?': ['The code IS the docs', "What's a doc?"],
  'Did you check the logs?': ['The logs are fine. Prod is not.', 'Which logs?'],
  'Can we hotfix it?': ["That's how we got here!", 'Hotfix incoming!'],
  'Is that behind a feature flag?': ["It's a feature!", 'The flag is "on"'],
  'Is prod okay?': ['Define "okay"', 'Prod is... vibing'],
  "Let's circle back on that": ["Let's circle back never!"],
  'Can you demo it Friday?': ['Friday deploy, baby!', 'I demo every time I ski'],
  'Did you rebase on master?': ['Clean rebase!', 'Force push!'],

  // Events.
  'Hey Robert, got a sec?': ["I'm out of office!", 'Is it about prod?', 'Nope!'],
  'Robert! Quick question!': ["It's just a one-line change!", 'Not it!'],
  "That's a P1": [
    "It's a known issue",
    "That tree wasn't in the requirements",
    "That's a product problem",
  ],
  'Write that up in the postmortem': [
    'Must be the cache',
    'Worked on my machine...',
    'I meant to do that',
  ],
  "Let's take this offline": ['Sounds like a you problem', 'Should have read the docs', 'Blocked!'],
  'Who put that rock in prod?': ['That rock is legacy code', 'Did YOU run replay checks?'],
  "I'll circle back": [
    'Have you tried turning it off and on again?',
    "Ha! That's a merge conflict",
  ],
  'Is that in the sprint?': [
    'Put THAT in my performance review',
    'It is now',
    'Add it to the sprint demo',
  ],
  'Cool, now ship it': ['Already shipped!', 'Zero downtime!', 'LGTM!'],
  'Ooh, tea!': ['Enjoy your tea!', 'Take your time. Really.'],
  'Tea break!': ['Take a long one!', 'Steep it for an hour'],
  'One sec. Tea.': ['Take ten!', 'Make it a pot'],
  'Is this oolong?': ["That's earl grey, boss", 'Read the label'],
};

/** Robert's answer to Hunter's last word on the game-over screen. */
export const ROBERT_CAUGHT_REPLIES = [
  '...can we take this offline?',
  'I can explain the PR',
  'In my defense, it passed CI',
  'Technically, you approved it',
  'This feels like a calendar invite',
  "Fine. But I'm putting this in the retro.",
] as const;
