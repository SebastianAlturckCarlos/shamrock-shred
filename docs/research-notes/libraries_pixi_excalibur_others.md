# Library evaluation: PixiJS v8 vs Excalibur.js (plus Godot web, Three.js, raw Canvas 2D) for a 2D top-down endless downhill browser game in TypeScript

Research date: 2026-12-18. GitHub and npm numbers come from live `gh api` and registry queries on that date. Bundle sizes come from the bundlephobia API on the same day. Data older than 2026 is flagged.

## Maintenance health, license, and version

### Takeaway

Both main candidates are actively maintained and permissively licensed. PixiJS is far larger: 49k stars, a release about every 2 to 6 weeks, and corporate sponsors. Excalibur is small but healthy: 2.4k stars, 36 open issues, and its first stable v1.0.0 shipped in November 2026. That release came with a large set of breaking renames, so tutorials written before v1 are now partly stale.

### Cited Findings

**PixiJS**

- Latest release is v8.23.0, published 2026-11-11. Releases before it: 8.22.0 (2026-10-01), 8.21.0 (2026-09-17), 8.20.1 (2026-08-26), 8.20.0 (2026-08-20), 8.19.0 (2026-06-04), and 8.18.0/8.18.1 (2026-04-14). That is a minor release roughly every 2 to 8 weeks. — [GitHub releases](https://github.com/pixijs/pixijs/releases)
- 49,165 GitHub stars and 331 open issues (515 open issues plus PRs). License is MIT. Last push was 2026-12-18. — [GitHub repo](https://github.com/pixijs/pixijs)
- Funded through GitHub Sponsors and Open Collective under the `pixijs` organization. — [FUNDING.yml](https://github.com/pixijs/pixijs/blob/dev/.github/FUNDING.yml)
- The June 2026 update names Playco, Yarn, and Wavedash as sponsors and reports more than 500,000 weekly npm downloads. It was written by Zyie (a PixiJS admin), and GoodBoyDigital (the original creator) still commits, for example PR #12329 in v8.23. — [PixiJS June 2026 blog](https://pixijs.com/blog/june-2026); [v8.23.0 release](https://github.com/pixijs/pixijs/releases/tag/v8.23.0)
- v8.23.0 added `SmoothGraphics` (shader anti-aliasing) and changed global pointer-move dispatch. It also merged the bundled AI-agent skills into a single `pixijs` skill, shipped in `node_modules/pixi.js/skills/`. — [v8.23.0 release](https://github.com/pixijs/pixijs/releases/tag/v8.23.0)
- Minor releases in v8 still carry "Behavior Change" notes. For example, v8.20.0 replaced `StructsAndGroups.isUniform` with `accessMode`, and that change "fails quietly". — [v8.20.0 release](https://github.com/pixijs/pixijs/releases/tag/v8.20.0)

**Excalibur.js**

- Latest release is v1.0.1 (2026-11-13). v1.0.0 shipped 2026-11-08. Before that came v0.32.0 (2025-12-23), v0.31.0 (2025-09-26), and v0.30.x (Dec 2024 to Jan 2025). That is about 1 to 2 minor releases a year, plus patches. — [GitHub releases](https://github.com/excaliburjs/Excalibur/releases)
- 2,396 GitHub stars and 36 open issues (59 open issues plus PRs). License is BSD-2-Clause. Last push was 2026-12-17. — [GitHub repo](https://github.com/excaliburjs/Excalibur)
- The v1.0.0 notes say: "Thirteen years, nearly 4,000 commits, and over 120 contributors later: Excalibur.js is v1.0.0!" New in v1: 2D lighting, a pause system, serialization, faster realistic physics, multi-pass materials and post-processors, a real Web Audio mixer and sound manager, a plugin API, and an Excalibur CLI with upgrade codemods. — [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)
- v1 brought heavy breaking changes. The build is now ESM-only, time units are milliseconds everywhere, there are dozens of `isX` getter renames, and the Sound API was rewritten. The project provides codemods through `create-excalibur`. — [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)
- Funding is personal to the lead maintainer, Erik Onarheim (eonarheim), through GitHub Sponsors, Patreon, Ko-fi, and Liberapay. No corporate sponsor is listed. — [FUNDING.yml](https://github.com/excaliburjs/Excalibur/blob/main/.github/FUNDING.yml)

**Others (brief)**

- Godot: 4.8-stable was released 2026-12-10, with 4.7.x and 4.6.x patches through 2026. The repo has 122k stars and 13,499 open issues. License is MIT. — [Godot releases](https://github.com/godotengine/godot/releases)
- Three.js: r187 was released 2026-10-30, with about one release every 1 to 3 months (r183 to r187 during 2026). The repo has 121.6k stars and 244 open issues. License is MIT. — [three.js releases](https://github.com/mrdoob/three.js/releases)
- Supporting libraries:
  - @pixi/sound: v6.2.0 (2026-12-11), MIT, 0 open issues. — [pixijs/sound](https://github.com/pixijs/sound)
  - howler.js: v2.2.4, released 2023-09-19 with no release since (data is old). Last push was 2025-11. It has 25.5k stars and 365 open issues. — [howler.js](https://github.com/goldfire/howler.js)
  - matter-js: npm latest 0.20.0. It has 18.8k stars and 234 open issues; last push was 2026-09-30. — [matter-js](https://github.com/liabru/matter-js)
  - detect-collisions: now redirects to `nenjack/check2d` on GitHub. That repo's last release was v9.31.0 (2025-11-03), and npm `latest` shows an odd version string, "10.10.2025". — [check2d repo](https://github.com/nenjack/check2d); [npm registry](https://registry.npmjs.org/detect-collisions/latest)

### Inferences

- PixiJS has the lower bus-factor risk and the bigger ecosystem. Excalibur depends heavily on one maintainer, but the v1 milestone signals API stability from here on.
- For Excalibur, the team should only follow docs and examples written for v1. Many blog posts and older samples use pre-v1 names such as `isKilled()`, `ex.Shape`, and seconds-based sound timing.
- Pin minor versions of PixiJS, because minor releases include behavior changes.

### Gaps

- I did not find an official Excalibur release-cadence policy or a public PixiJS v9 roadmap; the June 2026 blog does not mention v9.
- The current list of PixiJS core-team members was not verified beyond the blog author and release PR authors.

## License

### Takeaway

All options are permissive and fine for a shared team repo and a possible commercial release. PixiJS, Three.js, Godot, @pixi/sound, howler, and matter-js are MIT. Excalibur is BSD-2-Clause.

### Cited Findings

- PixiJS is MIT. Excalibur is BSD-2-Clause. Godot is MIT. Three.js is MIT. — GitHub license metadata for [pixijs](https://github.com/pixijs/pixijs), [Excalibur](https://github.com/excaliburjs/Excalibur), [godot](https://github.com/godotengine/godot), and [three.js](https://github.com/mrdoob/three.js)
- @pixi/sound, howler, matter-js, and detect-collisions are MIT. — [npm registry](https://registry.npmjs.org/) metadata

### Inferences

- BSD-2-Clause, like MIT, only requires keeping the copyright notice. It creates no practical difference for this project.

### Gaps

- None.

## 2D sprite rendering performance (WebGL/WebGPU, many objects)

### Takeaway

PixiJS is the performance leader for raw 2D sprite throughput. WebGL is its production default, and WebGPU is officially "experimental" in the renderer guide. Its v8 `ParticleContainer` is claimed to handle up to millions of particles. Excalibur's WebGL renderer batches sprites as well, but I found no published numbers for it. For a SkiFree-style game, with perhaps hundreds of trees, flags, and NPCs on screen, either library is far above what is needed.

### Cited Findings

- PixiJS v8 has three renderers: `WebGLRenderer` (the default and recommended option), `WebGPURenderer` ("experimental"; feature-complete, but browser inconsistencies may cause unexpected behavior), and `CanvasRenderer` (an experimental fallback). The docs say "Use the WebGL renderer for production applications." You choose the backend through `preference` in `autoDetectRenderer`, and preference arrays were added in v8.18/8.19. — [PixiJS renderers guide](https://pixijs.com/8.x/guides/components/renderers); [June 2026 blog](https://pixijs.com/blog/june-2026)
- PixiJS batching guidance:
  - Sprites can batch up to 16 textures, depending on hardware.
  - Interleaving object types or blend modes breaks batches. "sprite / sprite / graphic / graphic" takes 2 draw calls, while alternating them takes 4.
  - Use spritesheets.
  - Culling is off by default (`cullable = true` turns it on). It helps when the game is GPU-bound and hurts when it is CPU-bound.
  - Graphics objects with 100 points or fewer are batched.
    — [PixiJS performance tips](https://pixijs.com/8.x/guides/concepts/performance-tips)
- PixiJS v8's `ParticleContainer` uses lightweight `Particle` objects rather than full Sprites. PixiJS's own materials claim it can render "hundreds of thousands or even millions" of particles, show a million-bunny demo, and say it is more than 3x faster than v7. These are vendor claims, not independent benchmarks. Particles cannot have filters, masks, per-particle blend modes, or children. — [ParticleContainer v8 blog](https://pixijs.com/blog/particlecontainer-v8); [ParticleContainer guide](https://pixijs.com/8.x/guides/components/scene-objects/particle-container)
- The PixiJS repo describes itself as "the fastest WebGPU/WebGL engine" (a marketing claim). — [GitHub repo description](https://github.com/pixijs/pixijs)
- Excalibur v1 ships a single `ex.image-v2` image renderer, removing the legacy one, and adds multi-pass materials and post-processors plus 2D lighting. — [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)

### Inferences

- An endless downhill game only needs to draw what is near the camera. With chunk-based spawning and despawning, on-screen object counts stay in the low hundreds, where both engines should hold 60 fps on mid-range hardware.
- PixiJS's `ParticleContainer` is a good fit for snow spray and powder trails.
- WebGPU does not matter for this project, so plan on WebGL in either engine.

### Gaps

- I found no independent 2026 benchmark comparing PixiJS v8 and Excalibur v1 sprite throughput, and no Excalibur sprite-count numbers.

## Collision / physics

### Takeaway

Excalibur has collision and physics built in. Its Arcade solver is the default and its docs recommend it for top-down games. It also has collision events and a dynamic-tree broadphase. PixiJS has no physics or collision at all, so you add a library: detect-collisions/check2d (about 11 kB gzipped, for overlaps only) or matter-js (about 26 kB gzipped, for rigid bodies). For SkiFree-like hit detection, hand-written AABB or circle checks are enough.

### Cited Findings

- Excalibur physics:
  - The default `Arcade` solver is "for basic collision on non-rotated rectangles, such as platformers and tile-based or top-down games". It does not support friction.
  - The `Realistic` solver is opt-in, for rigid bodies.
  - `PhysicsConfig` includes `continuous` (for fast-moving objects) and `gravity`.
  - `ColliderComponent` and `BodyComponent` support box, circle, and polygon colliders.
  - Collision events are `precollision` (cancellable through `CollisionContact.cancel`), `postcollision`, `collisionstart`, and `collisionend`.
  - Broadphase uses a dynamic tree.
    — [Excalibur physics docs](https://excaliburjs.com/docs/physics)
- Excalibur v1 lists "Faster Realistic Physics". Collider shapes now come from `ex.Colliders` (Box, Polygon, Circle, Edge, Capsule), replacing `ex.Shape`. — [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)
- PixiJS's quick-start and core docs do not cover physics or audio; it is a rendering engine. — [PixiJS quick start](https://pixijs.com/8.x/guides/getting-started/quick-start)
- Bundle sizes (minified / gzipped) on bundlephobia:
  - matter-js 0.20.0: 83.2 kB / 25.9 kB.
  - detect-collisions: 35.2 kB / 11.2 kB.
    — [bundlephobia matter-js](https://bundlephobia.com/package/matter-js@0.20.0); [bundlephobia detect-collisions](https://bundlephobia.com/package/detect-collisions)

### Inferences

- Skier-versus-obstacle collisions (trees, rocks, flags, a chasing monster) are simple shape overlaps, and ramps and jumps are game logic rather than physics. Excalibur's Arcade solver plus collision events covers this out of the box.
- On PixiJS, about 50 lines of AABB or circle checks over a spatial grid would do, or detect-collisions if polygon hitboxes are wanted. matter-js is overkill.

### Gaps

- The detect-collisions package was renamed or moved to check2d, and its npm version string looks unusual. Confirm the right package name before adopting it.

## Input support (keyboard, pointer, gamepad, touch)

### Takeaway

Excalibur has all four input types built in: keyboard, pointer (mouse and touch combined), gamepad, and wheel. It also has an input mapper. PixiJS has only pointer, mouse, and touch events through its federated event system on display objects. Keyboard and gamepad must be written by hand with DOM `keydown`/`keyup` and `navigator.getGamepads()`, or added through a small library.

### Cited Findings

- Excalibur input is reached through `engine.input`. Keyboard: `engine.input.keyboard.isHeld(ex.Keys.W)`. Gamepad: `engine.input.gamepads.at(0).getAxes(ex.Axes.LeftStickY)`. "Mouse and Touch" has its own page. — [Excalibur input docs](https://excaliburjs.com/docs/input)
- The Excalibur source has `gamepad.ts`, `keyboard.ts`, `input-mapper.ts`, pointer files (`pointer-abstraction.ts`, `pointer-system.ts`, `pointer-type.ts`, and others), and `wheel-event.ts`. — [Excalibur src/engine/input](https://github.com/excaliburjs/Excalibur/tree/main/src/engine/input)
- v1 renamed `Gamepad.connected` to `isConnected` and `Gamepads.enabled` to `pollingEnabled`; gamepad polling is opt-in. — [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)
- PixiJS v8.23 changed how `globalpointermove`, `globalmousemove`, and `globaltouchmove` are delivered to interactive ancestors. This confirms its pointer, mouse, and touch event system; the release does not mention keyboard or gamepad. — [v8.23.0 release](https://github.com/pixijs/pixijs/releases/tag/v8.23.0)

### Inferences

- For a skiing game (left/right steering, speed up/slow down, jump), you need keyboard plus touch or tilt for mobile, with gamepad as a nice-to-have. Excalibur gives all of these for free. On PixiJS, expect roughly 100 to 200 lines for a small input layer.

### Gaps

- I did not fetch the PixiJS events guide page this session, so the claim that PixiJS has no keyboard or gamepad support rests on the absence of these features from the docs and release notes I read, plus general knowledge. Verify at https://pixijs.com/8.x/guides/components/events.

## Audio

### Takeaway

Excalibur v1 has a built-in Web Audio sound system with a channel mixer (music and SFX channels, master volume, mute). PixiJS has no audio of its own, so you add the official `@pixi/sound` (actively maintained, v6.2.0 in December 2026, about 11 kB gzipped) or howler.js (about 10 kB gzipped, but no release since 2023).

### Cited Findings

- Excalibur v1 rewrote Sound as "a real Web Audio mixer and sound manager":
  - Web Audio is the only implementation.
  - The routing is `Sound.output → mix gain → SoundChannel → SoundManager.output`.
  - `SoundManager.play(name, options)`.
  - Per-play `volume`, `pitch`, `playbackRate`, `loop`, `position`, and `duration`.
  - Channels are reached through `manager.getChannel('music')`.
  - Muting can be applied per sound, per channel, or on the master output.
    — [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)
- `@pixi/sound` v6.2.0 shipped 2026-12-11 under MIT. It is 42.9 kB minified, 11.3 kB gzipped. — [pixijs/sound releases](https://github.com/pixijs/sound/releases); [bundlephobia](https://bundlephobia.com/package/@pixi/sound@6.2.0)
- howler 2.2.4 is 36.5 kB minified, 9.7 kB gzipped. Its last release was 2023-09-19. — [bundlephobia](https://bundlephobia.com/package/howler@2.2.4); [howler releases](https://github.com/goldfire/howler.js/releases)

### Inferences

- Pairing PixiJS with `@pixi/sound` is the natural choice, since it is maintained by the same organization.
- howler still works fine but is effectively in maintenance mode.

### Gaps

- None material.

## Camera, scenes, and endless/procedural world support

### Takeaway

Excalibur has a first-class `Camera` with follow strategies, plus Scenes with transitions, TileMaps, and a Pause system. For an endless downhill game you would use `lockToActorAxis` or `elasticToActor`, and spawn or kill actors per chunk. PixiJS has no camera or scenes; you build a camera by moving a world `Container` and build scene management yourself (plain classes are enough).

### Cited Findings

- Excalibur `camera.ts` exposes these public methods: `lockToActor`, `lockToActorAxis`, `elasticToActor`, `radiusAroundActor`, `limitCameraBounds`, `shake`, `zoomOverTime`, and `move`. The cameras doc is at `site/docs/02-fundamentals/04-cameras.mdx`. — [Excalibur camera.ts](https://github.com/excaliburjs/Excalibur/blob/main/src/engine/camera.ts)
- The Excalibur docs sidebar has sections for Graphics, Screen & Viewport, Entity Component System, Resources, Actions, User Interface, Tile Maps, and Plugins. — [Excalibur docs](https://excaliburjs.com/docs/)
- Excalibur v1 has a Pause system (`Actor.canPause`, `Actor.isPaused`), a serialization system, and scene `Transition`s (for example `Slide`). The `TileMap` default `compositeStrategy` is now 'separate'. — [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)
- Excalibur v1 renamed `ex.Pool` to `ex.ArenaPool`, which is useful for recycling obstacles in an endless world. — [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)
- PixiJS documentation centers on Containers, transforms, and pivots. The quick start shows a container/transform example and no camera or scene API. — [PixiJS quick start](https://pixijs.com/8.x/guides/getting-started/quick-start)

### Inferences

- Neither engine has procedural generation built in. In both, the endless slope is a seeded chunk generator: spawn obstacle rows ahead of the camera and recycle ones that scroll off.
- In Excalibur this is actors plus `lockToActorAxis` and `ArenaPool`. In PixiJS it is a world Container offset by the player's y-position plus a pool of Sprites.
- Using floating origin (re-basing coordinates periodically) avoids float-precision drift in very long runs, in either engine.

### Gaps

- I could not fetch the Excalibur camera docs page (it returned 404 at /docs/camera), so the method list comes from source code rather than prose docs.

## TypeScript quality, Vite templates, and create-project CLIs

### Takeaway

Both are written in TypeScript, ship types, and have official Vite starters through a `create` CLI: `npm create pixi.js@latest` and the Excalibur CLI / `create-excalibur`. Excalibur is TypeScript-first by design. Its v1 API is now consistently named and uses milliseconds for time, and its CLI also runs upgrade codemods.

### Cited Findings

- PixiJS: `npm create pixi.js@latest` prompts for a template. "Creation templates" are recommended for beginners, and "Bundler templates" (with Vite + PixiJS recommended) for experienced developers. It requires Node 20 or later. One caveat: wrap startup code in an async function, because top-level await breaks production builds with Vite ≤6.0.6. — [PixiJS quick start](https://pixijs.com/8.x/guides/getting-started/quick-start)
- Excalibur is "a free and open source 2D game engine written in TypeScript". — [Excalibur docs](https://excaliburjs.com/docs/)
- Excalibur templates: TypeScript starters for Vite (recommended), Parcel 2, Rollup, and Webpack, plus Electron and Capacitor templates. Install with `npm install excalibur`. — [Excalibur installation](https://excaliburjs.com/docs/installation)
- The `create-excalibur` repo is described as "A repo bootstrapping tool to get you started making your first games!", and the v1 notes point to it for codemods. — [create-excalibur](https://github.com/excaliburjs/create-excalibur); [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)
- Excalibur v1's engine tsconfig uses `module: "esnext"` and `moduleResolution: "bundler"`, and the package is ESM-only. — [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)
- PixiJS ships AI coding-agent skills inside the npm package (since v8.19, consolidated in v8.23). — [June 2026 blog](https://pixijs.com/blog/june-2026); [v8.23.0 release](https://github.com/pixijs/pixijs/releases/tag/v8.23.0)

### Inferences

- Scaffolding is equally easy with either. Excalibur's ESM-only output and bundler module resolution match a modern Vite + TypeScript setup.

### Gaps

- The exact command name for the Excalibur CLI (`npm create excalibur@latest` versus `npx create-excalibur`) was not confirmed from the docs page, which only points to the Quick Start.

## Bundle size (minified and gzipped)

### Takeaway

Full-package figures from bundlephobia are: PixiJS 8.23.0 at 995 kB minified / 282 kB gzipped, Excalibur 1.0.1 at 637 kB / 165 kB, and Three.js r187 at 742 kB / 186 kB. PixiJS v8 is modular, so a sprite-only game that tree-shakes will be smaller than the full figure. Even so, PixiJS plus sound plus collision is in the same range as Excalibur, or larger. Godot web is about 25 MB or more before compression.

### Cited Findings

| Package           | Minified | Gzipped  | Source                                                             |
| ----------------- | -------- | -------- | ------------------------------------------------------------------ |
| pixi.js 8.23.0    | 995.2 kB | 282.4 kB | [bundlephobia](https://bundlephobia.com/package/pixi.js@8.23.0)    |
| excalibur 1.0.1   | 637.4 kB | 165.0 kB | [bundlephobia](https://bundlephobia.com/package/excalibur@1.0.1)   |
| three 0.187.0     | 742.3 kB | 185.7 kB | [bundlephobia](https://bundlephobia.com/package/three@0.187.0)     |
| @pixi/sound 6.2.0 | 42.9 kB  | 11.3 kB  | [bundlephobia](https://bundlephobia.com/package/@pixi/sound@6.2.0) |
| howler 2.2.4      | 36.5 kB  | 9.7 kB   | [bundlephobia](https://bundlephobia.com/package/howler@2.2.4)      |
| matter-js 0.20.0  | 83.2 kB  | 25.9 kB  | [bundlephobia](https://bundlephobia.com/package/matter-js@0.20.0)  |
| detect-collisions | 35.2 kB  | 11.2 kB  | [bundlephobia](https://bundlephobia.com/package/detect-collisions) |

- Unpacked npm sizes are pixi.js 80.4 MB, excalibur 5.3 MB, and three 21.0 MB. These are on-disk install sizes, not the shipped bundle. — [npm registry](https://registry.npmjs.org/pixi.js/latest)

### Inferences

- Bundlephobia measures the whole entry point, so real Vite builds with tree-shaking will be smaller, PixiJS especially. Every option is well under a typical 1 MB budget for a web game. Size is not a deciding factor between PixiJS and Excalibur, but it rules strongly against Godot.

### Gaps

- I did not measure tree-shaken builds of a minimal sprite game for each library.

## Docs, community, and onboarding for web developers new to games

### Takeaway

PixiJS has the larger community: 49k stars, more than 500k weekly downloads, and many examples. But it is a renderer, so newcomers must design the game loop, input, collision, camera, and audio themselves, which is where most game-dev pitfalls are. Excalibur's docs are organized as a game engine (Actors, Scenes, Physics, Input, Camera) and include tutorials. That makes onboarding easier for web developers new to games, despite its smaller community and the recent v1 API churn.

### Cited Findings

- PixiJS has more than 500k weekly npm downloads, and the team ships official AI-agent skills. — [June 2026 blog](https://pixijs.com/blog/june-2026)
- PixiJS quick-start content covers only setup and container basics; physics, audio, and game structure are absent. — [PixiJS quick start](https://pixijs.com/8.x/guides/getting-started/quick-start)
- The Excalibur docs have fundamentals sections (Graphics, Physics, Input, ECS, Actions, Tile Maps, UI, Plugins). The v1 release log includes new tutorials: an ECS primer, custom graphics, colliders, and event emitters. — [Excalibur docs](https://excaliburjs.com/docs/); [v1.0.0 release](https://github.com/excaliburjs/Excalibur/releases/tag/v1.0.0)
- Excalibur has 36 open issues, against 331 for PixiJS. — [Excalibur repo](https://github.com/excaliburjs/Excalibur); [PixiJS repo](https://github.com/pixijs/pixijs)

### Inferences

- A team of web developers new to games could likely get a playable skier faster in Excalibur. PixiJS gives more control, plus a stronger hiring and Stack Overflow footprint, if the team is comfortable writing a small engine layer.
- A reasonable PixiJS stack is: pixi.js + @pixi/sound + custom fixed-timestep loop (on `app.ticker` or rAF) + hand-rolled AABB collision + DOM keyboard/gamepad input. That is roughly 300 to 600 lines of engine glue.

### Gaps

- I found no recent, independent survey comparing onboarding time, and no Discord or community member counts.

## Godot (HTML5/web export): brief assessment

### Takeaway

Godot 4.8 (December 2026) is a capable engine with an excellent editor, but it fits a web-first, shareable TypeScript project poorly. Downloads are large (about 23 to 27 MB uncompressed for an empty 4.x export) and loads are slow (reports of about 15 s or more). C# cannot export to the web in Godot 4. The web build is WebGL2/Compatibility-renderer only. Threads need COOP/COEP headers, Safari has WebGL2 quirks, and web audio is limited.

### Cited Findings

- From the Godot 4.8 docs on web export:
  - Threaded exports need SharedArrayBuffer, which requires a secure context plus COOP/COEP headers; cross-origin isolation also rules out ads and third-party embeds.
  - Since 4.3, single-threaded export is the default. It is easier to host (for example on itch.io) but less performant.
  - "C# projects built with Godot 4 can't be exported to the web" (use Godot 3 for that).
  - The web build is WebGL 2.0 through the Compatibility renderer only, with no Forward+ or Mobile and no WebGPU yet.
  - Safari has WebGL2 issues, and Chromium or Firefox is recommended.
  - Web audio is sample-based by default, with no AudioEffects, reverb, or doppler, and positional audio may be unreliable.
  - Gamepads are not detected until a button is pressed.
    — [Godot docs: Exporting for the Web (4.8)](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html)
- Measured size: a Godot 4.1.2 default web export is 27.12 MB, 25.04 MB with a custom template, and 23.13 MB with wasm-opt (data from 2023). — [JohannesDeml/Godot-Web-LoadingTest](https://github.com/JohannesDeml/Godot-Web-LoadingTest)
- Anecdotal load times: about 15 s for a very small project with a custom template, roughly twice typical HTML5 games. Wasm compilation is cited as the main cost. — [Godot forum](https://forum.godotengine.org/t/why-html5-loading-time-with-godot-is-so-long/142532); [Godot forums](https://godotforums.org/d/24426-html-export-size-which-result-in-load-time)
- The docs recommend gzip or Brotli compression for .wasm and .pck files. — [Godot docs: optimizing for size](https://docs.godotengine.org/en/4.3/contributing/development/compiling/optimizing_for_size.html)

### Inferences

- GDScript is Python-like and easy to learn, but the team would leave the TypeScript/npm/Vite toolchain. Code review shifts to `.tscn` scene files and an editor-centric workflow. C# is not an option for web.
- Godot makes sense only if desktop or console ports become the priority later.

### Gaps

- No authoritative 2026 (Godot 4.7/4.8) empty-project web size or load-time benchmark was found; the size figures are from 4.1 (2023). I found no official study of how long GDScript takes to learn.

## Three.js and raw Canvas 2D: brief assessment

### Takeaway

Three.js (r187) is a 3D library. It could render a 2D or 2.5D skier with an orthographic camera and sprites, and would enable a stylized 3D or tilt-shift "remaster" look. But it brings no 2D conveniences, input, collision, audio-mixing, or scenes, and its gzipped size (186 kB) is about the same as Excalibur's. Raw Canvas 2D needs zero dependencies and is entirely feasible for SkiFree-scale visuals, but everything must be hand-built: the loop, the asset loader, sprite batching (no GPU batching), input, collision, audio, camera, and scenes.

### Cited Findings

- Three.js r187 was released 2026-10-30 under MIT and has 121.6k stars. Its full bundle is 742.3 kB minified / 185.7 kB gzipped. — [three.js releases](https://github.com/mrdoob/three.js/releases); [bundlephobia](https://bundlephobia.com/package/three@0.187.0)
- PixiJS itself still ships an experimental `CanvasRenderer` fallback, which shows that Canvas 2D is now a secondary path for 2D engines. — [PixiJS renderers guide](https://pixijs.com/8.x/guides/components/renderers)

### Inferences

- Three.js is worth considering only if the creative direction goes 3D or 2.5D (a perspective slope, real lighting, depth). Otherwise it adds complexity without game features.
- Raw Canvas 2D is a fine prototype path, and SkiFree's original sprite counts are tiny. For a team project, though, reinventing input, audio, collision, and camera costs more than adopting Excalibur. Canvas 2D also loses GPU batching, shaders, and particle effects (snow spray, lighting) that a "remaster" would want.
- Rough amount of hand-building:
  - Raw canvas: everything, about 800 to 1,500 lines before gameplay.
  - Three.js: input, collision, audio, scenes, and a 2D sprite and animation layer.
  - PixiJS: input (keyboard/gamepad), collision, audio (one package), camera, and scenes.
  - Excalibur: almost nothing beyond the game itself.

### Gaps

- No 2026 benchmark comparing Canvas 2D and WebGL sprite throughput was gathered. The line-count estimates are my inference, not sourced.
