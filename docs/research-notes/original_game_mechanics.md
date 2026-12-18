# SkiFree (1991, Chris Pirih): Mechanics and Design Analysis

These notes describe how the original game behaves. They are meant to inform an original downhill browser game and are written in our own words. No sprites, code, layouts, or long quotes are reproduced here.

**Source note.** Many mechanical details below come from reading the community decompilation [yuv422/skifree_decomp](https://github.com/yuv422/skifree_decomp). It is a reconstruction of the 32-bit v1.04 executable as C source and is labelled below as "decomp". It is not official source code and has no obvious open license. The team should use it only to understand behaviour and must never copy code or assets from it. Numbers taken from it are internal engine units, interpreted where noted.

## Controls: mouse vs keyboard, headings/poses, speed tiers, F key, jump, pause, other keys

### Takeaway

You steer with the keyboard (arrows or numpad) or the mouse. There are only a handful of discrete poses: straight down, two angled headings each side, and a stopped sideways stance each side. Each pose has a fixed target speed. Jumping is a separate key, and "F" toggles a hidden turbo that doubles movement per tick.

### Cited Findings

- The skier is steered with the keyboard or the mouse down an endless slope. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- Microsoft's KnowledgeBase says the game shipped with no online documentation of its scoring. To start a course, you place the skier between that course's start flags using the arrows or the mouse. — [MS KB Q100019 (archived)](https://www.infania.net/misc/kbarchive/kb/100/Q100019/index.html)
- Keyboard map, from the decomp's key handler:
  - Left/Right (or numpad 4/6) step the pose one notch around the heading wheel. If you are already sideways, pressing further pushes you sideways a few units, a sidestep/"walk".
  - Down (numpad 2) snaps to straight downhill.
  - Numpad 1/3 snap directly to the down-left/down-right angles. Numpad 7/9 snap to sideways left/right, which is the stopped stance.
  - Up (numpad 8) in a sideways pose makes a small uphill hop/step. This is how you climb.
  - Insert or numpad 0 is jump.
  - F2 starts a new game, F3 pauses, Enter restarts after death, and Esc minimizes the window (a "boss key").
  - Lowercase `f` toggles turbo mode.
  - Undocumented debug keys: `x`/`y` nudge the skier, `r` redraws, `t` single-steps the timer.
  - [decomp](https://github.com/yuv422/skifree_decomp)
- Pose and speed tiers (decomp, player velocity table). Each ground pose has its own target downhill speed:
  - Straight down is about 16 units/tick.
  - The shallow angles are about 12.
  - The steep angles are about 6.
  - Sideways is 0 (stopped).
  - Airborne poses allow roughly 20–24.
  - So there are 7 ground headings (down, 2 left, 2 right, sideways L/R) plus walk frames, crash frames, and several mid-air trick poses. — [decomp](https://github.com/yuv422/skifree_decomp)
- The game tick is a 40 ms timer, about 25 updates per second. The on-screen distance readout is the vertical position divided by 16, shown as meters. The speed readout converts velocity to a per-second figure. — [decomp](https://github.com/yuv422/skifree_decomp)
- Turbo: when the turbo flag is on, each tick applies the actor's velocity twice, which doubles both ground and air displacement. — [decomp](https://github.com/yuv422/skifree_decomp)
- Fan guides list F as "fast". Some also list S as "slow down". — [Cyberly cheats](https://www.cyberly.org/game-cheats/pc/ski-free.html). The decomp's character handler has no `s` binding (see Gaps).
- One walkthrough lists F2 = new game, F3 = pause, Left/Right to turn, and Up/Down to move on the slope. This matches the decomp. — [Cyberly walkthrough](https://www.cyberly.org/game-cheats/pc-walkthroughs/skifree.html)

### Inferences

- Speed comes entirely from pose. There is no throttle: pointing more downhill means faster, and sideways means stopped. Risk versus speed is a single steering decision, which is very readable. A remake can keep this "heading = speed" mapping and replace the coarse 7-pose quantization with analog or more finely stepped headings to get a modern feel.
- Speeds in m/s are approximate. With 16 units = 1 m and 25 ticks/s, straight-down cruise works out to about 25 "m/s" on the readout, so reaching 2000 m takes roughly 80 s of uninterrupted straight skiing. This is an estimate from decomp constants, not a measured value.

### Gaps

- I could not confirm exactly how mouse steering maps to poses (for example, whether it aims at the cursor). The decomp handles mouse messages, but I did not trace that path.
- The "S slows down" claim appears only in fan cheat pages and has no binding in the decomp's char handler. It may be inaccurate, or it may come from another version.

## Modes/areas: free ski, slalom, tree slalom, freestyle

### Takeaway

There are three marked courses near the top of the map, plus open free-skiing. Slalom and Tree Slalom are timed races with a +5 s penalty for each missed gate. Freestyle is scored in "style points" from airtime, tricks, and jumping over things, minus penalties for crashes. Best results are saved per mode.

### Cited Findings

- The courses are Slalom, Freestyle, and Tree Slalom. You enter each by skiing between its start flags at the 37 m mark. — [MS KB Q100019](https://www.infania.net/misc/kbarchive/kb/100/Q100019/index.html)
- Slalom is scored from 37 m to 540 m, and Tree Slalom from 37 m to 1040 m. In both, the score is your time, with 5 s added per missed gate. — [MS KB Q100019](https://www.infania.net/misc/kbarchive/kb/100/Q100019/index.html)
- Freestyle runs from 37 m to 1040 m. Points:

  | Action                                   | Points   |
  | ---------------------------------------- | -------- |
  | Scare a dog                              | +3       |
  | Jump over anything                       | +6       |
  | Make a novice skier or snowboarder crash | +20 each |
  | Jump a "magic mushroom"                  | +100     |
  | Jump a burning tree                      | +1000    |
  | Hit an obstacle                          | −32      |
  | Cross yellow snow                        | −16      |
  | Crash landing                            | −64      |

  Air tricks score per unit of airtime: about 8× for a backscratcher, 4× for a flip, 2× for a helicopter, and 1× for plain air. — [MS KB Q100019](https://www.infania.net/misc/kbarchive/kb/100/Q100019/index.html)

- Mid-air, Up and Down cycle through trick poses, and each tick held in a trick pose adds style points. On landing, some trick poses resolve to a clean landing and others to a crash-landing state that costs −64. — [decomp](https://github.com/yuv422/skifree_decomp)
- Walking or climbing poses cost −1 style point per tick. — [decomp](https://github.com/yuv422/skifree_decomp)
- The three modes have separate update routines, and best results are written to the Entertainment Pack INI file. Slalom modes store times and freestyle stores points. — [decomp](https://github.com/yuv422/skifree_decomp)
- Wikipedia describes slalom as weaving through flags in the shortest time, freestyle as ramps and tricks for points, and tree slalom as slalom with extra obstacles. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- Beyond the courses, the slope continues as open free-skiing. Giant Bomb's summary says that after the chosen course you just keep skiing until a yeti chases you at 2000 m. — via search summary of [Giant Bomb](https://giantbomb.com/wiki/Games/SkiFree) (direct fetch was blocked with 403)

### Inferences

- The structure is "three short objective lanes plus an endless sandbox". The same physics serves time trials, trick scoring, and pure exploration, so content cost stays low and replay value stays high.
- The scoring table is jokey (burning trees are worth 1000, yellow snow costs points). The humor is in the numbers, which is a cheap, effective tone-setter.

### Gaps

- I found no source giving exact gate counts or how the game detects a "missed" gate. That is intentionally not needed for an original design.

## Obstacles and entities: what crashes, slows, or launches you

### Takeaway

Solid objects (trees, rocks, stumps, novice skiers, snowboarders, the chairlift and its poles, burning and walking trees) crash you if you hit them on the ground and award points if you clear them in the air. Small things (dogs, flags, signs) only halve your speed. Moguls and bumps give small hops. Ramps launch you, with airtime proportional to your speed.

### Cited Findings

- Entity types in the engine:
  - Player, novice/beginner skier, dog, snowboarder, chairlift, four yetis, burning tree, walking tree, moguls, slalom flag, tree, rock/stump, bump, jump ramp, sign. — [decomp `types.h`](https://github.com/yuv422/skifree_decomp)
- Collision outcomes for the player (decomp):
  - **Crash** on contact while grounded: tree, rock/stump, novice skier, snowboarder, chairlift, burning tree, walking tree. Penalty −32.
    - A glancing hit on a tree's edge (more than half a sprite-width off-center) only halves speed instead of crashing.
    - If you are high enough in the air, you clear the object instead: +6, or +1000 for a burning tree, which then turns back into a normal tree.
    - Hitting a tree while airborne sets it on fire (+16) and you wipe out.
  - **Slow only**: dogs, slalom flags, and signs halve vertical speed. Yellow-snow patches (left by the dog) cost −16.
  - **Small hop**: bumps give a short airborne state (+1). Moguls give a hop and halve speed if you are moving fast.
  - **Launch**: ramps set airtime equal to current downhill speed, so a faster approach means a bigger jump (+1).
  - **Hidden gag**: skiing backward (moving uphill) into a particular stump turns it into a mushroom, which is worth +100 when jumped later.
  - [decomp](https://github.com/yuv422/skifree_decomp)
- NPCs react too:
  - Novice skiers fall over when hit (+20 if the player caused it).
  - Dogs get "scared" by moving skiers (+3).
  - Snowboarders crash into trees, rocks, skiers, and each other, and they jump bumps and ramps.
  - [decomp](https://github.com/yuv422/skifree_decomp); point values confirmed by [MS KB Q100019](https://www.infania.net/misc/kbarchive/kb/100/Q100019/index.html)
- Pirih's original version had humorous touches, such as snow turning yellow where dogs had been and stumps turning into mushrooms when skied backward. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree) (citing Bown)
- PC Gamer's Matt Elliott singled out the trees as nasty little saplings. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)

### Inferences

- There is a clear three-tier hazard grammar: hard obstacles crash you, soft ones slow you, terrain launches you. The air/ground state flips hazards into rewards, because what crashes you on the ground scores points in the air. This is the core risk-reward loop and is worth keeping in spirit.
- NPCs that interact with the world on their own (snowboarders wiping out, dogs, walking trees) create unscripted comedy at very low cost.

### Gaps

- I did not determine the walking tree's behaviour beyond the fact that it stops when it collides with something.

## Crash and recovery states

### Takeaway

A ground crash puts the skier into a "tumbling" state that bleeds off speed one unit per tick until stopped, then into a "sitting in the snow" state. You recover by steering. An airborne crash lands into the same tumbling state with a bigger penalty. Recovery is short (well under a second from full speed) but kills all your momentum.

### Cited Findings

- In the grounded-crash state, horizontal and vertical velocity each move one unit toward zero per tick. Once both are zero, the skier switches to a fallen-down state. From that state, Left/Right return the skier to a sideways stance, so you get up by steering. Up/Down/jump are ignored while in crash states. — [decomp](https://github.com/yuv422/skifree_decomp)
- An air wipeout (hitting a tree while airborne, or landing in certain trick poses) uses a separate state. On touchdown it resolves to the grounded crash, with −64 for a crash landing. — [decomp](https://github.com/yuv422/skifree_decomp); penalty values in [MS KB Q100019](https://www.infania.net/misc/kbarchive/kb/100/Q100019/index.html)

### Inferences

- From a cruise speed of about 16 units/tick at 25 ticks/s, the slide-out takes about 0.6 s, followed by however long the player takes to press a steering key. The real cost of a crash is lost speed, not lost time. That matters a lot once the chaser is active (see below).

### Gaps

- I did not measure wall-clock recovery in a running copy. The figure above is derived from decomp constants.

## The chaser (Abominable Snow Monster / "Yeti")

### Takeaway

The monster is boundary-triggered, not time-triggered. The engine keeps four yetis parked outside the play area: about 2000 m downhill, about 1000 m to each side, and about 125 m uphill of the start. Whichever boundary you cross, that yeti hunts you, and it is faster than a normal skier. Turbo (F) lets you outrun it in a straight line, but any crash lets it catch up. Even when you get away, it keeps reappearing about one screen behind you.

### Cited Findings

- Popular sources say the monster appears after passing 2000 m, chases the skier, and eats them if it catches them. Fans theorize about outrunning it, most commonly by pressing F to exceed the normal speed limit. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree) (citing Vincent, PC Gamer)
- The engine actually spawns four yeti objects, each with its own boundary:
  - Bottom: about 32000 units ≈ 2000 m.
  - Left and right: ±16000 units ≈ ±1000 m.
  - Top: about −2000 units ≈ 125 m above the start.
  - Until you cross its boundary, each yeti drifts to and waits just past that line. — [decomp](https://github.com/yuv422/skifree_decomp)
- Chase behaviour once triggered (decomp):
  - Each tick the yeti moves toward the player, capped at about ±16 units sideways, up to 26 units downhill, and about 10 units uphill.
  - If the player is more than one window width or height away, the yeti teleports to exactly one screen-distance from the player, so it can never be left far behind.
  - A roar sound plays while it hunts.
  - [decomp](https://github.com/yuv422/skifree_decomp)
- Catch: on contact the player is removed. The yeti plays a "grab and eat" animation lasting about 3 s, with timed sub-stages at about 0.5 s, 0.7 s, 1 s, and 3 s, then returns to its normal behaviour. The game ends, and Enter or F2 restarts. — [decomp](https://github.com/yuv422/skifree_decomp); the author's site lists dedicated roar and "gobble" sounds for the monster — [ski.ihoc.net](https://ski.ihoc.net/)
- F key: fan sources agree that turbo lets you go faster than the monster, but hitting any obstacle lets it catch you. Some players consider using F cheating. — search summary of [PC Gamer retrospective](https://www.pcgamer.com/remembering-skifree-and-the-yeti-that-still-haunts-our-dreams/) and [Cyberly](https://www.cyberly.org/game-cheats/pc/ski-free.html)
- Escape is described as nearly impossible. — [Giant Bomb](https://giantbomb.com/wiki/Games/SkiFree) (via search summary). Climbing uphill also meets a yeti above the start. — [MobyGames trivia](https://www.mobygames.com/game/41662/skifree/trivia/) (via search summary; direct fetch blocked)
- PC Gamer's retrospective reportedly mentions that a second yeti can appear if you survive long enough. — search summary of [PC Gamer](https://www.pcgamer.com/remembering-skifree-and-the-yeti-that-still-haunts-our-dreams/). This is consistent with the four boundary yetis in the decomp.

### Inferences

- Why F works: the normal straight-down cruise (about 16 units/tick, up to about 24 in the air) is slower than the yeti's downhill cap (26). Turbo doubles player displacement (about 32 on the ground), which beats it. Because of the one-screen teleport leash, you are never truly free. One crash, which costs your momentum, and it catches you. This is a neat "you can delay fate, but not forever" design.
- Going uphill cannot work. Climbing is a slow hop, the yeti's uphill cap (10) is still faster than that, and a separate yeti guards the area above the start.
- Design lesson: the chaser turns an aimless sandbox into a story with an ending. It also acts as a soft world boundary in every direction, without visible walls.

### Gaps

- I found no first-hand statement from Pirih about why he added the monster.
- "Appears at 2000 m" is accurate for the downhill direction only. Popular sources rarely mention the side and uphill triggers.

## Rendering/world: projection, camera, procedural world, extent

### Takeaway

The game is a fixed-skier, scrolling top-down view drawn at a steep 3/4 angle (sprites face the camera, depth sorted by Y). Objects are generated around the viewport as the player moves. The playfield has defined borders (about ±1000 m sideways, about 2000 m downhill before the yeti) and wraps in some versions.

### Cited Findings

- The skier is held at a fixed screen offset while the world scrolls. A margin of about 120 px around the window governs where objects are spawned and culled. Persistent objects (courses, chairlift towers, yetis) live in a separate list from transient random scenery. — [decomp](https://github.com/yuv422/skifree_decomp)
- The chairlift is laid out as a fixed column of towers at regular vertical intervals, with chairs moving up one side and down the other. — [decomp](https://github.com/yuv422/skifree_decomp)
- Pirih targeted a 386/VGA PC. To keep animation flicker-free over the slow ISA bus, he wrote a dirty-rectangle scheme that merges overlapping redraw regions and blits only what changed. The 2005 rebuild uses about 1% CPU. — [ski.ihoc.net](https://ski.ihoc.net/)
- Pirih's site notes that slopes "wrap around" in v1.0, that this was lost in later builds, and that it was restored in v1.04. — [ski.ihoc.net](https://ski.ihoc.net/)
- Wikipedia describes the slope as endless. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)

### Inferences

- "Endless" is true in feel, but in practice the yeti boundaries make it a bounded arena. A modern remake can use true chunked procedural generation (seeded per chunk) and keep a chaser-style soft boundary.
- Collision is effectively 2D rectangles plus a separate "height in air" value. Jumps are a fake Z axis compared against obstacle sprite height. This is a cheap pseudo-3D trick that is easy to reproduce in any 2D engine.

### Gaps

- I did not determine the exact wrap behaviour (horizontal versus vertical) or the random-scenery density per screen.

## History: authorship, release, source, re-releases, remakes

### Takeaway

Chris Pirih wrote SkiFree in C at home in 1991 while working as a Microsoft programmer. It ported his earlier VAX Fortran text game. It shipped in Microsoft Entertainment Pack 3 (October 1991). Pirih recovered the source in 2005 and released a free 32-bit build, v1.04. Since then it has had many ports, remakes, and homages, including Microsoft's own Edge "Surf" game.

### Cited Findings

- Pirih first wrote a text-mode VAX/VMS skiing game in Fortran for VT100 terminals, inspired by Activision's Atari 2600 _Skiing_. In 1991 he rewrote it in C for Windows 3.0 as "WinSki". — [ski.ihoc.net](https://ski.ihoc.net/); [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- An Entertainment Pack program manager noticed it. Microsoft renamed it SkiFree and shipped it in Entertainment Pack 3 in October 1991. Pirih was paid a one-time fee (he cites about 100 MSFT shares) with no royalties. — [ski.ihoc.net](https://ski.ihoc.net/); [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- Further releases:
  - _Best of Microsoft Entertainment Pack_ (1994).
  - Verbatim GameSampler floppies.
  - A Game Boy Color compilation (2001).
  - An iOS port by GearSprout (2013, briefly titled "SkeeFree").
  - [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- A 1993 attempt at "Version 2" added split-screen multiplayer, crude AI opponents, and sound, plus more realistic physics. Pirih says the physics made it unplayable, so it stalled, and the source was lost. — [ski.ihoc.net](https://ski.ihoc.net/)
- In April 2005 Pirih found the v1.03 source and released a 32-bit build. v1.04 followed in October 2005, fixing bitmap colors and restoring wrap-around. — [ski.ihoc.net](https://ski.ihoc.net/); [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- In February 2016 the game was added to the Internet Archive's browser-emulated Windows 3.x Showcase and became the site's most popular item within a week. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree); [Internet Archive blog](https://blog.archive.org/2016/02/11/internet-archive-does-windows-hundreds-of-windows-3-1-programs-join-the-collection/); [archive.org item](https://archive.org/details/win3_SKIFREE)
- Microsoft's Edge "Surf" game (2020, edge://surf) is a surfing homage to SkiFree, with a kraken chaser. A 2021 update swapped in the SkiFree monster. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- Fan web ports and remakes:
  - [basicallydan/skifree.js](https://github.com/basicallydan/skifree.js): MIT-licensed JS port with touch steering.
  - [cdleveille/skifreejs](https://github.com/cdleveille/skifreejs): HTML5 canvas remake.
  - [Downhill Free](https://per-k-grok.itch.io/downhill-free): built with ct.js.
  - A [game-jam entry where you play the yeti](https://www.gamespot.com/articles/indie-developer-makes-skifree-but-youre-the-yeti-for-game-jam/1100-6515815/).
  - [yuv422/skifree_decomp](https://github.com/yuv422/skifree_decomp): a byte-matching decompilation of v1.04.
  - Sources: [Ecosyste.ms listing](https://awesome.ecosyste.ms/projects/github.com%2Fbasicallydan%2Fskifree.js); [osgameclones](https://osgameclones.com/skifree/)

### Inferences

- The "role reversal" and "different sport" homages (playing the yeti, Edge Surf) show the format survives reskinning well. The essential identity is a downhill dodge plus an unstoppable comedic pursuer, not skiing as such.
- Legal note for the team: SkiFree's name, sprites, and monster design are someone else's property. Microsoft reportedly told GearSprout it was "no longer claiming rights" ([Wikipedia](https://en.wikipedia.org/wiki/SkiFree), citing Destructoid), but Pirih owns the original. An original game should use its own name, art, and chaser character.

### Gaps

- I could not reach Ars Technica's 2016 piece directly. The Internet Archive popularity claim is cited through Wikipedia (Machkovech, Ars Technica) and the IA blog.

## Why the design endures

### Takeaway

Critics credit a tiny, instantly legible control scheme, a pure risk-versus-speed trade-off, absurd humor, and above all the inescapable monster, which turns a casual toy into a memorable, slightly terrifying story. Its short-session, endless-run structure also anticipates the modern endless runner.

### Cited Findings

- PC Gamer (Brittany Vincent, 2018):
  - Frames SkiFree as a precursor to endless runners, played in quick bursts.
  - Describes futile attempts to build enough speed off jumps to outrun the Yeti.
  - Notes the monster "still haunts our dreams" for a generation of players.
  - [PC Gamer](https://www.pcgamer.com/remembering-skifree-and-the-yeti-that-still-haunts-our-dreams/)
- Rock, Paper, Shotgun (Alec Meer, 2014) quipped that the monster turns skiing into the world's most dangerous sport. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- PC Magazine (Benj Edwards, 2015) ranked SkiFree the best game in Entertainment Pack 3, specifically because of the monster. Hardcore Gamer ranked the monster #2 among video-game yetis. The Escapist (Lisa Foiles, 2013) ranked it the #1 ski game, calling it a classic. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- Contemporary 1992 reviews were lukewarm on depth: "simple skiing simulation" (Game Player's), and humorous but limited graphics (PC Magazine). The first three Entertainment Packs sold over 500,000 copies by September 1992. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- Its massive reach (bundled with Windows-era PCs and on promotional disks, including a Kellogg's cereal offer) helped make it a shared cultural memory. — [PC Gamer](https://www.pcgamer.com/remembering-skifree-and-the-yeti-that-still-haunts-our-dreams/); [Wikipedia](https://en.wikipedia.org/wiki/SkiFree)
- A cult following persists in the PC community. — [Wikipedia](https://en.wikipedia.org/wiki/SkiFree) (citing TechRepublic)

### Inferences

These are design lessons for an original game:

1. **One-decision core.** Heading = speed = risk. Anyone understands it within seconds.
2. **Ground/air duality.** The same object is either a hazard or a bonus, depending on whether you are airborne.
3. **A world with personality.** Dogs, novices, snowboarders, yellow snow, and burning trees generate emergent slapstick.
4. **A dramatic, unfair-feeling ending.** The pursuer gives an open sandbox stakes and a punchline, and it creates folklore ("can you escape it?").
5. **Secrets reward curiosity.** The F key, the mushroom, and the uphill yeti spread by word of mouth.
6. **Short sessions and instant restart.**

The opportunity for a remaster is to keep these pillars while adding what 1991 lacked: analog steering, readable telegraphing of the chaser, a fair and skill-based escape mechanic in place of a hidden key, progression, and sharing.

### Gaps

- I did not find long-form academic or design-blog analyses, such as GDC talks, dedicated to SkiFree. Most "why it endures" commentary is short retrospective journalism.
- Polygon, Kotaku, and The Verge retrospectives were not retrieved. Kotaku (Fahey) is cited only via Wikipedia for the tree-slalom description.
- The TCRF page for SkiFree returned unusable content (it appeared to contain injected text), so I did not use it.
