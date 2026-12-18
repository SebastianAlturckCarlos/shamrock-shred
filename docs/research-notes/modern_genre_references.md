# Modern Genre References: Downhill and Endless-Runner Descendants of SkiFree

Scope: design patterns from modern downhill and endless games that could make an original, SkiFree-inspired browser game feel fresh, plus what "remaster", "remake" and "spiritual successor" mean today. Research date: December 2026. All summaries are paraphrased. Items marked "Inference" are my own reasoning, not sourced facts.

## 1. Alto's Adventure / Alto's Odyssey: what makes them feel good

### Takeaway

Alto pairs a one-input trick system (tap to jump, hold to flip, chain into combos that build speed) with a procedural slope. The setting changes on its own through a day/night cycle and weather, and a goals list gives each run a short-term objective. The elder chase supplies tension that comes straight from SkiFree's yeti. Reviewers agree the game is not original mechanically. Its atmosphere, audio and polish are what lift it.

### Cited Findings

- **Controls:** The rider moves on their own across procedurally generated terrain. The player only chooses when to jump. A tap jumps, and holding mid-air performs tricks (backflips). — [Wikipedia: Alto's Adventure](https://en.wikipedia.org/wiki/Alto%27s_Adventure); [MacStories review](https://www.macstories.net/reviews/altos-adventure-review-a-beautiful-descent/)
- **Inspiration and goal:** The trick system was meant to be "easy to learn, hard to master", modeled on the Tony Hawk games the founders grew up with. Other cited influences include Ski Safari, Tiny Wings, Journey, Monument Valley and Windosill. — [Wikipedia](https://en.wikipedia.org/wiki/Alto%27s_Adventure)
- **Combos:** Tricks chained in quick succession form combos, which raise both score and speed. — [IGF entry](https://igf.com/altos-adventure); [Wikipedia](https://en.wikipedia.org/wiki/Alto%27s_Adventure)
- **Light trick depth:** One reviewer said you "rarely go beyond combining backflips with basic grinds", and that the combo system is simplified and not fully in the player's hands. — [MacStories](https://www.macstories.net/reviews/altos-adventure-review-a-beautiful-descent/)
- **Rock bounce:** Bouncing off rocks is a deliberate mechanic, not a fail state. Sunlit ice gives fast acceleration that sets up big jumps. — [MacStories](https://www.macstories.net/reviews/altos-adventure-review-a-beautiful-descent/)
- **Elder chaser:** Past a certain distance you wake an elder sleeping by a campfire, who chases you on a llama with a stick. If he catches you, "Respect your elders" appears and the run ends. — [Trusted Reviews](https://www.trustedreviews.com/alto-s-adventure-review) / [Pocket Gamer hands-on](https://www.pocketgamer.com/altos-adventure/hands-on-with-altos-adventure-chasing-llamas-on-a-snowboard-across-beautiful-mou/). Sources disagree on whether the weapon is a stick or a whip.
- **Goals:** There are 180 goals, three active at a time (for example travel a distance, catch llamas, backflip over a chasm, grind rooftops, outsmart elders). Clearing them raises your level. Coins buy upgrades and power-ups. One reviewer wanted more to buy to strengthen the sense of progress. — [Wikipedia](https://en.wikipedia.org/wiki/Alto%27s_Adventure); [MacStories](https://www.macstories.net/reviews/altos-adventure-review-a-beautiful-descent/)
- **Dynamic day/night and weather:** Each run follows a day/night cycle with weather such as storms, rain, dusk and dawn. One reviewer noted the weather changes how the game feels even though it doesn't change how it plays. — [MacStories](https://www.macstories.net/reviews/altos-adventure-review-a-beautiful-descent/); [Wikipedia](https://en.wikipedia.org/wiki/Alto%27s_Adventure)
- **Audio:** Piano notes build in intensity as you descend, and caught llamas make a satisfying "pop". — [MacStories](https://www.macstories.net/reviews/altos-adventure-review-a-beautiful-descent/)
- **Reception:** Alto's Adventure scored 92 on Metacritic. Critics praised the art and atmosphere but called the gameplay unoriginal. It was built in Unity by a small team (Snowman plus Harry Nesbitt). — [Wikipedia](https://en.wikipedia.org/wiki/Alto%27s_Adventure)
- **Odyssey's additions:** Wall riding was found during development as a "one-touch addition". Beta testers showed it needed refining and better teaching. Grinding got deeper (moving rails, multi-tier grinds that sway), and biomes add water and tornadoes. The team says it deliberately kept the one-input "purity" and avoided a complex trick system. — [Pocket Gamer interview](https://www.pocketgamer.com/altos-odyssey/interview-a-closer-look-at-team-altos-stunning-sequel-altos-odyssey)
- **A cut chaser idea:** An early lemur that rode on your back and stole coins was dropped because losing coins felt "overwhelmingly dissatisfying". — [Pocket Gamer interview](https://www.pocketgamer.com/altos-odyssey/interview-a-closer-look-at-team-altos-stunning-sequel-altos-odyssey)
- **Birds of Paradise:** These passive companions fly alongside you and loop when you trick. They were a late addition that players often name as a favorite. — [Pocket Gamer interview](https://www.pocketgamer.com/altos-odyssey/interview-a-closer-look-at-team-altos-stunning-sequel-altos-odyssey)
- **Calm as a design pillar:** The team says the series' calm feeling comes from its art and music. Odyssey added "a richer soundscape". The minimalist art invites players to "fill in the blanks". — [Pocket Gamer interview](https://www.pocketgamer.com/altos-odyssey/interview-a-closer-look-at-team-altos-stunning-sequel-altos-odyssey)

### Inferences

- Alto's elder is essentially SkiFree's yeti reframed: a chaser that shows up at a distance threshold. It shows the chaser mechanic still works decades later, and that dressing it in theme and humor matters.
- The cut lemur is a useful lesson. Punishments that take away earned resources feel worse than ones that end the run outright. Our chaser should end runs or threaten them, not slowly drain the player.
- Cosmetic variety (time of day, weather) that leaves rules unchanged is cheap to build in 2D and adds a lot of perceived freshness.
- Moving from side view (Alto) back to top-down (SkiFree) means "tricks" need a top-down reading, such as jump arcs shown with shadow and scale, or spins shown by sprite rotation.

### Gaps

- I found no first-party postmortem with numbers (GDC or Game Developer) for either Alto game. Snowman's "Making of" posts were not retrieved.
- I could not confirm the details of Odyssey's Zen mode or its dynamic weather from the sources I fetched, though both are widely known features.

## 2. Lonely Mountains: Downhill (and Snow Riders): readability, momentum, route-finding, checkpoints

### Takeaway

Megagon chose its art style for gameplay readability: a fast, nearly open descent has to be readable at a glance. The camera looks ahead of the rider, each trail has a long "scenic" main route plus tiers of shortcuts, and checkpoints anchor that route. The controls are deliberately simple, with physics that are realistic but tuned for feel. This is the most directly transferable reference for a top-down descent game.

### Cited Findings

- **Readable art style:** The low-poly style was picked for readability, not budget. In a fast game with nearly open levels, players need to understand trail layout at first glance, and simpler visuals make landmarks easier to remember. — [80.lv: Level & Game Production of Lonely Mountains: Downhill](https://80.lv/articles/level-game-production-lonely-mountains-downhill)
- **Look-ahead camera:** The camera follows at a set angle and distance that shift with speed and direction. It aims at a _predicted future position_ to show more of the trail ahead, trading responsiveness against jitter. Hand-placed triggers adjust it in specific sections, and designers use it to foreshadow routes, hint at missed shortcuts, hide secrets and frame landmarks. — [80.lv](https://80.lv/articles/level-game-production-lonely-mountains-downhill)
- **Main route and shortcut tiers:** Each trail has a main "scenic" route through every checkpoint, usually the easiest but longest. Shortcuts come in three tiers: official (clearly marked), semi-official (look like natural terrain and are needed for harder challenges) and unofficial (emergent physics routes that speedrunners find). — [80.lv](https://80.lv/articles/level-game-production-lonely-mountains-downhill)
- **Checkpoints:** Start, finish and checkpoints are placed at blockout. Checkpoints anchor the main route and give each trail its progression. — [80.lv](https://80.lv/articles/level-game-production-lonely-mountains-downhill)
- **Control and momentum:** Controls were the foundation, with input complexity kept low so players focus on flow. Pure realism felt stable but not believable, so the team blended real inertia, drag and friction with faked balance and suspension plus sound. Crashes switch to a ragdoll. — [80.lv](https://80.lv/articles/level-game-production-lonely-mountains-downhill)
- **Low-key failure:** A previewer liked that crashes skip over-the-top or goofy feedback, which keeps attention on the riding. — [Hardcore Gamer preview](https://hardcoregamer.com/previews/bikes-brakes-bold-choices-in-lonely-mountains-downhill/325679/)
- **Production cost:** Each hand-built mountain took about 3–4 months or more. — [80.lv](https://80.lv/articles/level-game-production-lonely-mountains-downhill)
- **Snow Riders:** The skiing follow-up, _Lonely Mountains: Snow Riders_, launched in January 2025. Its OpenCritic Top Critic Average is 81 with an 88% recommend rate, and PC Gamer gave it 89. Critics praised the handling and scenery and highlighted multiplayer. One reviewer found solo play thin. — [OpenCritic](https://opencritic.com/game/17995/lonely-mountains-snow-riders); [iPorter review via OpenCritic](https://opencritic.com/iporter/review/17995/lonely-mountains-snow-riders)

### Inferences

- A look-ahead camera is the single most valuable readability trick for a top-down skier at speed. SkiFree's fixed camera, with the skier near the top, gives little warning. Offsetting the camera downhill in proportion to speed directly addresses "unfair" collisions.
- The "scenic route plus shortcuts" structure could be made procedural: generate a guaranteed-safe corridor, then add riskier shortcut lanes that reward knowledge and nerve.
- Snow Riders shows a crowded premium niche (3D, hand-authored, multiplayer). A browser game should set itself apart through instant access, short sessions and seeded or shared runs rather than competing on fidelity.

### Gaps

- No source quantified the camera look-ahead parameters.
- The Codecks podcast with the developers was not reviewed.

## 3. Snowboard Kids, SSX, Steep, Descenders, Grand Mountain Adventure, Shredders: transferable mechanics

### Takeaway

The clearest transferable ideas are SSX's tricks-fuel-boost loop and its visible "spell the word" goal, Descenders' procedural runs with lives and set-piece "boss jumps" that unlock shortcuts, and Grand Mountain Adventure's challenge-dense open mountain. Coverage for Snowboard Kids, Steep and Shredders was thin in this session.

### Cited Findings

- **SSX Tricky boost loop:** Landing tricks fills a meter and falls drain it. A full meter enables "Uber" tricks, and each one adds a letter of "TRICKY". Completing the word gives unlimited boost for the rest of the run. Sources disagree on whether that takes five or six Ubers. — [Giant Bomb: Uber Trick System](https://giantbomb.com/wiki/Concepts/Uber_Trick_System); [Wikipedia: SSX Tricky](https://en.wikipedia.org/wiki/SSX_Tricky)
- **Descenders' procedural generation:** Reviewers rate its procedural tracks as the game's main strength, though Gamereactor felt track design could be better. — [Push Square](https://pushsquare.com/reviews/ps4/descenders); [Gamereactor](https://www.gamereactor.eu/descenders-review/)
- **Descenders' lives:** The limited lives system is the most common complaint. Lives come back too slowly to make risky stunts worth it, and one review ties this to problems with the procedural generation. — [Gamereactor](https://www.gamereactor.eu/descenders-review/); [Impulse Gamer](https://www.impulsegamer.com/?p=95875)
- **Boss jumps:** These are big set pieces (for example a jump over a fire-watch tower, or onto a ramp hanging from a helicopter). Clearing one unlocks a shortcut to the next biome. — [Thumbsticks](https://www.thumbsticks.com/descenders-review/); [Push Square](https://pushsquare.com/reviews/ps4/descenders)
- **Grand Mountain Adventure:** An open-world ski resort game for mobile (Toppluva), with several European destinations, 100+ challenges (racing, freeride, freestyle in the style of Steep) and multiplayer. One writer called it the most accurate ski-resort simulation they had seen in a game. — [Unofficial Networks](https://unofficialnetworks.com/2020/10/19/grand-mountain-adventure/); [TouchArcade forum listing](https://devforums.toucharcade.com/threads/pre-order-01-22-2020-grand-mountain-adventure-by-toppluva-ab.403313)

### Inferences

- SSX's loop (tricks fuel boost, boost helps you outrun a threat) maps neatly onto a SkiFree-style chaser: tricks become the way to escape the yeti-equivalent. That turns SkiFree's famously unwinnable chase into a skill test.
- Descenders' "boss jump" fits as a periodic hand-authored set piece inside a procedural run, giving runs milestones and memorable moments.
- Grand Mountain Adventure's map dotted with challenges suggests a "resort" meta-layer, where you unlock new slopes and lifts, as an alternative to a pure endless run.
- Descenders' lives complaint warns that failure economies which discourage risk undercut a game about stunts.

### Gaps

- I gathered no sourced findings on Snowboard Kids (weapons and items in kart-racing style), Steep (open-world mountain, multiple sports) or Shredders (realistic snowboarding, 2022). The writer should treat any claims about them as unsourced.

## 4. SkiFree-like indie/web games, spiritual successors and browser remakes

### Takeaway

There's a long tail of fan remakes and homages, but no dominant modern "SkiFree successor". The most visible is Microsoft's own Edge Surf, a built-in browser game that reuses SkiFree's structure. Inverting the premise (playing as the yeti) has already been done as a jam game.

### Cited Findings

- **Origins:** SkiFree was made by Microsoft programmer Chris Pirih in his spare time and licensed to Microsoft for a small one-time fee. It shipped in Microsoft Entertainment Pack 3 and is often called a forerunner of endless runners. Its famous feature is the yeti that eventually catches the player. — [PC Gamer](https://pcgamer.com/uk/remembering-skifree-and-the-yeti-that-still-haunts-our-dreams)
- **Edge Surf:** Microsoft Edge has a built-in game (edge://surf) heavily inspired by SkiFree, with a winter skin where you ski and flee an abominable snowman. — [TechRadar](https://techradar.com/news/microsoft-edge-resurrects-this-classic-windows-game-when-your-internet-dies)
- **Playing as the yeti:** A game jam entry reverses the roles so the player controls the yeti eating skiers. — [GameSpot](https://www.gamespot.com/articles/indie-developer-makes-skifree-but-youre-the-yeti-for-game-jam/1100-6515815/)
- **Fan remakes:** These include RetroSki (vanilla HTML5/JS browser game with a yeti) — [Korben](https://korben.info/en/retroski-retro-ski-game.html); a top-down Unity SkiFree remake on itch.io — [itch.io](https://brendanmagnan.itch.io/skifree-remake); SkiiFree '26, a solo-developer remake — [portfolio](https://echodevgames.github.io/JesseAdams_Portfolio/projects/SkiiFree.html); and an index of open-source clones — [OSGameClones](https://osgameclones.com/skifree/).
- **3D revival:** A 3D revival of SkiFree was announced. — [NME](https://www.nme.com/news/cult-classic-microsoft-game-skifree-is-getting-a-3d-revival-3473168)
- **iOS:** The original reached iOS at one point. — [Kotaku](https://kotaku.com/the-most-terrifying-skiing-video-game-ever-arrives-on-i-5974805)

### Inferences

- Faithful clones are common and add little. Originality needs a new hook, such as tricks as the escape tool, a different chaser relationship, seeded daily runs, or a distinct art direction.
- Edge Surf sets the bar for a free, instant, browser-based SkiFree-like game, so the team should play it as a direct competitor and reference.

### Gaps

- I did not verify the current status or quality of individual fan remakes, or the release status of the 3D revival.

## 5. Endless-runner design patterns: difficulty, chunks, seeds, meta-progression, ghosts and retention

### Takeaway

The proven toolkit has several parts: chunk-based generation from hand-authored pieces, a "budget" or grammar that relaxes over time to ramp difficulty, and solvability constraints for fairness. Shared-seed daily runs with leaderboards are cheap to build and bring players back. Short sessions supported by a long goal list and collection drive retention.

### Cited Findings

- **Two-stage generation in Sure Footing:** An action generator first drafts an abstract sequence of moves using a grammar (for example, no repeats, and X cannot follow Y). A geometry generator then maps each action to a hand-built prefab. — [Game Developer: Procedural level generation in Sure Footing](https://gamedeveloper.com/design/keep-running-procedural-level-generation-in-sure-footing)
- **Budgets for difficulty:** Each action or variant has a cost, and the per-segment budget grows over time. Constraints start tight and relax during play. Similar patterns are costed on an easy-to-hard scale. Sector changes swap "mutators" such as fog or camera shifts. A chaser enemy speeds up the longer you survive. A "running pace" setting changes starting budgets and growth and can disable enemies. — [Game Developer: Sure Footing](https://gamedeveloper.com/design/keep-running-procedural-level-generation-in-sure-footing)
- **Hand-authored chunks:** Running on Magic hand-tags each chunk with a category and difficulty, and the generator only arranges them. — [ModDB: The procedural levels of Running on Magic](https://www.moddb.com/news/the-procedural-levels-of-running-on-magic)
- **Common ramp levers:** Runner speed and per-obstacle spawn probabilities are the usual levers. Chunks are created ahead of the player and destroyed behind. — [Game Developer: building a simple procedurally generated platformer](https://www.gamedeveloper.com/programming/building-a-simple-procedurally-generated-platformer); [Endless Runner module](https://seanking11.github.io/gamebootcamp/modules/04-endless-runner)
- **Fairness through constraints:** Constraint validation (every chunk solvable) is a core requirement. Uncontrolled spawn probability hurts perceived fairness, per a 2026 Chalmers thesis (student work, so treat it as indicative). — [Endless Runner module](https://seanking11.github.io/gamebootcamp/modules/04-endless-runner); [Chalmers thesis](https://odr.chalmers.se/bitstreams/a5265a58-a60f-473f-a28f-8121e0fc7641/download)
- **Daily runs:** A shared seed changes every 24 hours with a leaderboard, an idea Spelunky popularized. Designs differ on attempts: Caveblazers allows one per day, Dead Cells unlimited with best score kept, and OlliOlli unlimited practice plus one committed attempt. Caveblazers' daily mode took about a weekend to build. Dead Cells reported about 7,000 daily runs per day. — [Game Developer: The 24-hour ticket](https://gamedeveloper.com/design/the-24-hour-ticket-examining-daily-runs-)
- **Daily-run pitfalls:** Unlimited attempts let players memorize (or watch videos of) the seed. One-shot runs punish players with less time. The daily can swallow the main game. — [Game Developer: The 24-hour ticket](https://gamedeveloper.com/design/the-24-hour-ticket-examining-daily-runs-); [PC Gamer on Spelunky daily](https://pcgamer.com/now-playing-the-spelunky-daily-challenge)
- **Why shared seeds feel fair:** Everyone faces the same luck, so scores reflect adaptation. — [Kotaku: More games need daily challenge modes](https://kotaku.com/more-games-need-daily-challenge-modes-1740109783)
- **Crossy Road retention:** Hipster Whale prioritized retention and sharing over user acquisition and monetization. Matt Hall said he spent a third to half his time on retention, which he defined as players playing as long as they like while still wanting to come back tomorrow. — [Thumbsticks](https://www.thumbsticks.com/crossy-road-how-hipster-whale-reinvented-free-to-play/); [PocketGamer.biz](https://www.pocketgamer.biz/crossy-road-sharing-retention/)
- **Goal lists:** Alto's three-active-goals system (180 total) is a lightweight meta-progression that gives each short run a purpose. — [Wikipedia: Alto's Adventure](https://en.wikipedia.org/wiki/Alto%27s_Adventure)

### Inferences

- For a browser game, a seeded PRNG (with the date as seed) makes daily runs nearly free, and saving input logs against a seed enables "ghost" replays with no server-side simulation.
- The Sure Footing budget-and-grammar model suits a slope generator well. Costed obstacle clusters, a growing budget, and grammar rules such as "never two tight-gap clusters in a row" or "always leave a lane at least N px wide" make this practical.
- Biome or "sector" changes with mutators (night, fog, blizzard) give the feel of Alto's weather while also adding difficulty.

### Gaps

- I found no sourced material specifically on ghost racing in endless runners. Retention benchmark figures for web games were not gathered.

## 6. Remaster vs remake vs spiritual successor

### Takeaway

A remaster updates the original's code and assets for modern hardware with gameplay unchanged. A remake reinterprets the original with new assets and often changed design. A spiritual successor is a new, differently named game that carries the feel of an earlier one. The user's brief ("inspired by, not an exact copy") clearly points to the spiritual-successor category, which also avoids trademark and IP issues with the "SkiFree" name and assets.

### Cited Findings

- **Remaster:** The original code and assets are brought up to date for modern hardware. Quality varies with effort. — [TechRadar: remakes vs remasters](https://www.techradar.com/news/game-remakes-vs-remasters-whats-the-difference); [Push Square](https://www.pushsquare.com/features/video-reboot-remaster-and-remake-whatrs-the-difference)
- **Remake:** A newer interpretation with updated or changed assets, which can bring new ideas into the core concept beyond presentation. — [TechRadar](https://www.techradar.com/news/game-remakes-vs-remasters-whats-the-difference); [Epic Games Store](https://store.epicgames.com/news/video-game-remakes-vs-remasters-what-are-they-why-do-they-happen)
- **Blurry lines:** The terms are contested (for example, The Last of Us Part I). Some games sit between the two. — [GameSpot](https://gamespot.com/articles/in-2023-we-still-cant-decide-what-a-remake-is/1100-6511158/); [Nintendo Life](https://nintendolife.com/features/talking-point-remake-vs-remaster-whats-your-definition)
- **Nightdive's view:** The retro specialist has explained the difference from a studio's perspective and noted that the public increasingly appreciates the work involved. — [VGC](https://videogameschronicle.com/news/retro-specialist-nightdive-explains-the-difference-between-a-remake-and-remaster)
- **Spiritual successor:** A new game that feels like a follow-up to an existing series but uses a different name, often for licensing reasons. Bloodstained is a spiritual successor to Castlevania: Symphony of the Night. — [TechRadar](https://www.techradar.com/news/game-remakes-vs-remasters-whats-the-difference)
- **Genre precedent:** Alto (endless descent with an elder chaser) and Edge Surf (a SkiFree-style chase under Microsoft's own brand) show how far the template can be reinterpreted. — [Wikipedia: Alto's Adventure](https://en.wikipedia.org/wiki/Alto%27s_Adventure); [TechRadar: Edge Surf](https://techradar.com/news/microsoft-edge-resurrects-this-classic-windows-game-when-your-internet-dies)

### Inferences

- Players expect a remaster to be faithful, and they forgive a spiritual successor for changing things as long as the core feel survives (the "kinda unfair" chaser, the top-down dodge, the deadpan humor). Calling the project a "remaster" would set the wrong expectation.
- Using the SkiFree name, sprites or exact yeti design is an IP risk, since Microsoft distributes SkiFree and ships Edge Surf. The project should use its own name and characters. This is not legal advice.

### Gaps

- None of the sources directly studied player expectations, such as survey data, for each category.

## 7. Common pitfalls: unfair procedural deaths, readability at speed, touch controls

### Takeaway

The sourced pitfalls are unsolvable or spiky procedural content, failure economies that discourage risk, punishments that take earned rewards, and hard-to-read fast scenes. The documented remedies are constraint-validated generation, a look-ahead camera, readability-first art, and simple inputs. I found little sourced material specific to touch controls.

### Cited Findings

- **Unsolvable or spiky generation:** Solvability constraints are a core requirement, and uncontrolled spawn randomness harms perceived fairness. — [Endless Runner module](https://seanking11.github.io/gamebootcamp/modules/04-endless-runner); [Chalmers thesis](https://odr.chalmers.se/bitstreams/a5265a58-a60f-473f-a28f-8121e0fc7641/download); [Cornell CS5152 lecture slides](https://www.cs.cornell.edu/courses/cs5152/2026sp/lectures/lecture14/slides-14.pdf)
- **Readability at speed:** In Lonely Mountains, art and camera choices (simple shapes, landmarks, a predictive look-ahead camera) exist specifically to keep fast descents readable. — [80.lv](https://80.lv/articles/level-game-production-lonely-mountains-downhill)
- **Punishing failure economies:** Descenders' slow-to-recover lives frustrate players and discourage stunts. — [Gamereactor](https://www.gamereactor.eu/descenders-review/)
- **Losing earned rewards feels bad:** Alto's team cut a coin-stealing mechanic for that reason. — [Pocket Gamer interview](https://www.pocketgamer.com/altos-odyssey/interview-a-closer-look-at-team-altos-stunning-sequel-altos-odyssey)
- **Teaching new mechanics:** Even a one-touch addition (wall ride) needed beta-driven refinement and explicit teaching. — [Pocket Gamer interview](https://www.pocketgamer.com/altos-odyssey/interview-a-closer-look-at-team-altos-stunning-sequel-altos-odyssey)
- **Touch controls:** Descenders' Android port was criticized for frustrating controls, while Alto's single-input design is praised as accessible. — [Android Central](https://androidcentral.com/gaming/android-games/descenders-impressions); [Wikipedia: Alto's Adventure](https://en.wikipedia.org/wiki/Alto%27s_Adventure)

### Inferences

- Top-down skiing needs steering on top of jump and trick input, which is harder on touch than Alto's tap-only scheme. Options include drag-to-steer (finger x-position sets the angle, like SkiFree's mouse control) with tap or hold for jump and trick, or tilt as an option. Both need playtesting on phones.
- SkiFree's chaser was designed to be effectively unbeatable. A modern version should telegraph the chaser (audio cue, off-screen indicator) and give players a skill-based way to escape it, so deaths feel earned rather than arbitrary.
- In top-down view, obstacles must stand out from the snow by silhouette and color as well as size. Scrolling speed should be capped relative to how far ahead the camera shows.

### Gaps

- I found no authoritative source (GDC talk or postmortem) on touch-control design for top-down steering games, or on recommended reaction-time windows and look-ahead distances.
