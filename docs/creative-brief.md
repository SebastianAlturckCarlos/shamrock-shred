# Creative brief

This is our original spiritual successor to the 1991 downhill genre. It turns the takeaways in [research.md](research.md) into a concept. For each area below we list options and pick one. The picks are proposals for the team to challenge, not final decisions.

**Ground rules:**

- The game uses its own name, characters, art, music and courses.
- We borrow the genre (top-down downhill, steer for speed, hazards, jumps, a chase) and nothing else.
- Nothing comes from the original game or from any decompilation of it.

> **Decisions locked on 2026-12-18**, which override the proposals below where they differ:
>
> - **Title:** **Shamrock Shred**, a nod to Shamrock Trading Corporation for this internal team game. Use no official company logos or marks unless that has been cleared.
> - **Characters:** two team-provided reference photos define the cast.
>   - **Robert** (the runner) is the player: curly brown hair, blue blazer.
>   - **Hunter** (the chaser) rides the growing snowball: short dark hair, tan sweater, light blue collar.
>     Both are original cartoon sprites drawn in code from those traits. The photos are not in the repo, and the display names are set in `src/config/characters.ts`. Pip and Big Lou below are superseded.
> - **Premise:** this replaces the courier fantasy. Robert merged some code that broke production, and Hunter, his manager, is chasing him down the mountain to talk about it. Parcels and cabins in the later roadmap get re-themed to match.
> - **Mechanics:** the chase works as proposed: the snowball grows by swallowing obstacles, rocks chip it, and tricks fill tailwind for an escape.
> - **v0.1 scope:** approved as listed in the MVP section. It is now built; see the README.

---

## 1. Theme and fantasy

What is the player doing on this mountain, and why?

| #   | Option                        | Pitch                                                                            | Strength                                                                                        | Risk                                                |
| --- | ----------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| A   | **Mountain courier**          | You ski parcels down to the cabins scattered across a huge, ridiculous mountain. | Gives every run a purpose: deliveries become goals, gates and collectibles. Strong comic voice. | Delivery logic adds scope.                          |
| B   | Sledding kid                  | A backyard hill that never ends, seen through a kid's imagination.               | Charming and instantly readable.                                                                | Low skill ceiling; tricks feel odd on a sled.       |
| C   | Alien sandboarder             | Dune-surfing on a desert moon.                                                   | Very fresh look.                                                                                | Loses the cozy snow feel the team is nostalgic for. |
| D   | Ski patrol rookie             | You rescue tourists on the way down.                                             | Built-in non-player-character humor.                                                            | Rescue mechanics drift away from "go fast".         |
| E   | You are the mountain's mascot | A runaway costumed mascot fleeing a ski resort.                                  | Funny premise.                                                                                  | A one-joke premise; the chase motivation is thin.   |

**Pick: A, Mountain courier.** It solves the "why am I skiing?" question the original never answered. It also gives us a natural home for goals, collectibles and a gates mode without bolting on systems.

## 2. The chaser

We need an original pursuer that fixes what the 1991 version lacked: it should be telegraphed, readable, and escapable through skill.

| #   | Option                       | How it works                                                                                                                                                                     | Counterplay                                                                                                                             |
| --- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| A   | **The Snowball ("Big Lou")** | A boulder of snow that starts small at the summit and _grows_ as it rolls, swallowing trees, signs and skiers it hits. It shows up after a distance threshold, or if you dawdle. | Lead it into rock outcrops to chip it smaller. Outrun it with boost. Its size is always visible, so the danger is readable at a glance. |
| B   | Avalanche front              | A wall of white sweeping across the whole screen width.                                                                                                                          | Pure speed. Simple, but there are no interesting choices.                                                                               |
| C   | Rival courier                | A smug competitor on a jet-ski-sled who steals your parcels.                                                                                                                     | Race them. **Rejected:** stealing earned rewards is the exact pattern the Alto team cut.                                                |
| D   | Blizzard                     | Visibility shrinks as the storm closes in.                                                                                                                                       | Stay ahead of the fog line. A good mutator, but a weak antagonist.                                                                      |

**Pick: A, Big Lou the snowball, with D reused as a weather mutator.**

Why Lou works:

- **Its threat is physical and readable**, because size equals danger.
- **It creates emergent comedy**, as it swallows non-player skiers and grows.
- **It gives the player an active tactic**: steer it into rocks to wear it down. That is skill, not just speed.
- **It ends the run when it catches you.** It never drains your score or parcels.

Two cues announce Lou before it appears:

- **Audio:** a rumble that builds.
- **Screen:** an off-screen arrow at the top edge of the screen.

## 3. Movement and feel

- **Analog carving instead of 7 fixed poses.** The heading is a continuous angle:
  - Pointing straight down accelerates you.
  - Turning across the slope bleeds speed.
  - A hard turn to sideways is the brake.
  - A small amount of momentum carries through turns, so carving feels physical. It is tuned for feel, not realism.
- **Controls:**
  - Keyboard: left/right to steer, down to tuck, up to brake.
  - Mouse: aim the cursor to steer.
  - Touch: drag to steer, tap to jump.
- **Verbs:** steer, jump, and one _trick_ button that is used in the air only. No further verbs in v1.
- **Readability:** the camera looks further ahead as speed rises, and top speed is capped by how far ahead you can see.

## 4. Core loop twists

| Idea                                    | In?   | Notes                                                                                                                                                         |
| --------------------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ground hazard, air bonus**            | Yes   | This is the scoring engine. A tree you clear in the air is worth points; hit it on the ground and you crash.                                                  |
| **Tailwind meter**                      | Yes   | Landing tricks fills it. Spending it gives a burst of speed, the only reliable way to escape Lou (an SSX-style loop).                                         |
| **Parcels**                             | Yes   | Pick them up along the slope and drop them off at cabins. There are 3 rotating goals per run ("deliver 5 parcels", "jump a moose", "make Lou eat 3 snowmen"). |
| **Authored chunks + difficulty budget** | Yes   | Hand-built obstacle clusters with difficulty costs and a guaranteed safe lane, plus riskier shortcut lanes.                                                   |
| **Seeded runs**                         | Yes   | One seed fully determines the course. This makes daily runs and ghosts nearly free to build.                                                                  |
| Upgrades between runs (skis, wax)       | Later | Risks grind. Add only if retention needs it.                                                                                                                  |
| Lives/health                            | No    | Players criticize them in Descenders for punishing risk. Instant restart instead.                                                                             |

## 5. Modes

| Mode               | What it is                                                                                                       | Release |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- | ------- |
| **Open Mountain**  | Endless free run: deliver, score, and survive Lou.                                                               | v0.1    |
| **Express Route**  | A fixed seeded course of delivery cabins used as gates, timed, with +5 s per missed cabin. Our answer to slalom. | v0.2    |
| **Air Mail**       | A trick park: a short course packed with ramps, scored on style.                                                 | v0.3    |
| **Daily Dispatch** | A shared daily seed and leaderboard, with ghost replays of teammates' best runs from recorded inputs.            | v0.3    |

The original had a freestyle area; Air Mail covers the same ground with our own trick system.

## 6. World, characters and tone

- **Art direction:** a flat-vector, limited palette (about 6 colors plus snow). It is a cozy cutout look with clear silhouettes:
  - Hazards that **crash** you have angular, dark shapes.
  - Things that **slow** you are round and mid-tone.
  - Things that **launch** you are bright, with an upward chevron.

  The categories are told apart by shape, not only by color.

- **Cast (all original):**
  - **Pip**, the courier, in a too-big parcel backpack.
  - **Big Lou**, the snowball.
  - **Grandma Rhoda's cabins**, the delivery points.
  - Hazards with personalities: a moose who steps into your lane, tourists on inflatable donuts, a snowman-building club, and rival couriers who wipe out on their own.
- **Biomes and mutators** (cheap ways to keep things fresh): pine forest, then glacier, then a frozen village, with night, fog and blizzard as mutators.
- **Humor:** deadpan postal bureaucracy. Crash screens read like delivery-failure slips ("Recipient not home. Courier in tree."). Secrets are hidden for word of mouth.
- **Audio:** original music in an upbeat "surf rock on ice" style. Music layers build as Lou approaches. Sound effects use procedural Web Audio where possible.

## 7. Accessibility

- Colorblind-safe palette, plus shape-coded hazard categories.
- Remappable keys and a one-hand mode (mouse only, or arrows plus one key).
- A reduced-motion toggle that turns off screen shake and limits camera zoom.
- An optional "Gentle Lou" setting: a slower chaser with a longer warning time.

---

## Decision summary

**Working title:** **Downhill Dispatch**. Alternatives: _Parcel Peak_, _Special Delivery_, _Powder Post_.

**Pitch:** You're Pip, the only courier brave or foolish enough to deliver mail across an endless mountain. Carve down a freshly seeded slope each run. Jump the trees you'd otherwise hit, land tricks to build tailwind, and drop parcels at Grandma Rhoda's cabins. Keep half an eye on the rumble behind you: Big Lou, a snowball that grows by eating everything in its path. You can't stop Lou, but with clean lines, smart tricks and a few well-placed boulders, you can make it work for every meter.

### v0.1 MVP (vertical slice)

1. Analog steering with momentum: keyboard + mouse.
2. An endless, seeded chunk generator that always leaves a safe lane.
3. Three hazard classes, crash / slow / launch, as placeholder shapes.
4. Jump and airtime: obstacles cleared in the air score points.
5. A crash state: slide, recover, lose speed.
6. **Big Lou:**
   - a distance-triggered spawn with a rumble and an off-screen arrow
   - it grows when it swallows things and shrinks when it hits rocks
   - catching you ends the run
7. **The Tailwind meter:**
   - landing the trick button fills it
   - spending it gives a speed boost
8. A HUD showing distance, score and tailwind. Instant restart, and the best score stored locally.

### Later

- Parcels and cabins, and the 3-goal rotation (v0.2)
- The Express Route mode (v0.2)
- Touch and gamepad controls (v0.2)
- Air Mail, Daily Dispatch, and ghosts (v0.3)
- Biomes, weather, and original art and audio (ongoing)
- A shared leaderboard backend (v0.3+)

### Engineering notes for scaffolding

- Phaser 4.3.x with Arcade Physics, on Vite + TypeScript. Pin the exact version.
- Keep `src/core/` (RNG, chunk generation, scoring, chaser rules) engine-free and unit-tested with Vitest.
- Phaser lives only in `src/game/`, which holds the scenes and the rendering and input adapters.
