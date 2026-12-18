# Phaser vs KAPLAY for a 2D top-down endless downhill browser game (TypeScript), as of Dec 2026

Research date: 2026-12-18. Numbers marked "measured" come from the npm registry API, the GitHub REST API, and the published npm tarballs, all pulled on 2026-12-18. Facts marked "(prior knowledge, not re-verified)" are in Inferences/Gaps only.

## 1. Maintenance health: version, cadence, latest release, maintainer, stars, issues

### Takeaway

Phaser is in very healthy shape. Phaser 4 went stable on 10 Apr 2026, is now at 4.3.0 (10 Dec 2026), and is backed by a company. KAPLAY is active but much smaller. Its stable line (3001.0.19) has not had a release since June 2025, and all current work goes into a v4000 line that is still alpha (alpha.28, 8 Dec 2026).

### Cited Findings

- **Phaser `latest` on npm is 4.3.0, published 2026-12-10.** Earlier 4.x releases: 4.0.0 (2026-04-10), 4.1.0 (2026-04-30), 4.2.0 (2026-06-19), 4.2.1 (2026-07-09). The last Phaser 3 release was 3.90.0 (2025-05-23). Measured — [npm registry: phaser](https://registry.npmjs.org/phaser)
- **Phaser 4 took about 14 months of release candidates.** RC2 came out in April 2025 and RC7 in March 2026. Stable 4.0.0 shipped 10 Apr 2026. — [GitHub releases](https://github.com/phaserjs/phaser/releases)
- **Phaser 4.3.0 "Arrakis" is large: 32 new features, 34 changes, 175 bug fixes.** — [GitHub releases](https://github.com/phaserjs/phaser/releases)
- **Phaser repo stats:** 41,090 stars. The API's open_issues_count is 20, which the GitHub UI splits into 3 open issues and 17 open PRs. Last push 2026-12-10. License MIT. Measured via the [GitHub API](https://api.github.com/repos/phaserjs/phaser) and the [releases page](https://github.com/phaserjs/phaser/releases)
- **Phaser is "commercially developed and maintained by Phaser Studio Inc".** — [Phaser README](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/README.md)
- **Phaser gets about 873,579 npm downloads per week** (week of 2026-12-11 to 12-17). Measured — [npm downloads API](https://api.npmjs.org/downloads/point/last-week/phaser)
- **KAPLAY `latest` on npm is 3001.0.19, published 2025-06-15.** The `next` tag is 4000.0.0-alpha.28 (2026-12-08). Alphas have shipped about every 1–2 months: alpha.20 (Jun 2025), 21 (Aug), 22 (Oct), 23 (Nov), 24 (Dec 12), 25 (Dec 25), 26 (Jan 2026), 27 (Mar 2026), 27.1 (May 2026), 28 (Dec 2026). Measured — [npm registry: kaplay](https://registry.npmjs.org/kaplay)
- **KAPLAY's website promotes v4000.** It announces "v4000 Alpha 28 is out" and invites people to try @next. The docs version selector still defaults to 3001.0.19. — [kaplayjs.com](https://kaplayjs.com/); [KAPLAY optimization guide](https://kaplayjs.com/docs/guides/optimization/)
- **KAPLAY repo stats:** 1,862 stars. The API's open_issues_count is 73, which the UI splits into 58 open issues and 15 open PRs. Last push 2026-12-17. License MIT. Measured via the [GitHub API](https://api.github.com/repos/kaplayjs/kaplay) and the [releases page](https://github.com/kaplayjs/kaplay/releases)
- **KAPLAY is maintained by "the KAPLAY Team and core contributors".** Named contributors include slmjkdbtl (the original Kaboom author), lajbel, mflerackers and niceEli, plus "+89 more contributors". Listed sponsors are Colyseus, Wavedash and RD Consultance, with funding through Open Collective and Cafecito. — [KAPLAY README](https://raw.githubusercontent.com/kaplayjs/kaplay/master/README.md); [kaplayjs.com](https://kaplayjs.com/)
- **KAPLAY gets about 18,077 npm downloads per week**, roughly 1/48 of Phaser's. Measured — [npm downloads API](https://api.npmjs.org/downloads/point/last-week/kaplay)

### Inferences

- Phaser has the lower long-term risk: corporate backing, a regular release cadence, very few open issues, and about 48x the downloads.
- With KAPLAY, a team must choose between a stable line that is about 18 months old (3001) and an alpha (4000) that still has breaking changes in nearly every release. Neither option is ideal for a shared team repo.

### Gaps

- I could not get Discord member counts. The Discord invite API returned non-JSON for both communities.

## 2. License

### Takeaway

Both libraries are MIT-licensed, so neither has a licensing blocker.

### Cited Findings

- **Phaser: MIT.** Measured via the license field in the [GitHub API](https://api.github.com/repos/phaserjs/phaser)
- **KAPLAY: MIT.** Measured via the license field in the [GitHub API](https://api.github.com/repos/kaplayjs/kaplay)

### Inferences

- Neither license is a factor in choosing between them.

### Gaps

- None.

## 3. 2D sprite rendering performance (WebGL/WebGPU, batching, many objects)

### Takeaway

Phaser 4 has a rewritten WebGL renderer with batched quads and GPU layers for huge counts of static objects, plus a deprecated Canvas fallback. Neither library ships WebGPU. KAPLAY is WebGL-based and simpler, and its docs focus on culling offscreen objects. Neither publishes independent benchmarks, but an endless skier with a few hundred trees and obstacles on screen is well within both libraries' range.

### Cited Findings

- **Phaser 4 replaced the v3 Pipeline system with a `RenderNode` architecture.** Batch handler nodes create their own buffers, and quads use index buffers (4 vertices per quad instead of 6). — [CHANGELOG v4.0.0](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/changelog/v4/4.0/CHANGELOG-v4.0.0.md)
- **Phaser's Canvas renderer "is still available but deprecated".** Almost all new v4 features are WebGL-only. — [CHANGELOG v4.0.0](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/changelog/v4/4.0/CHANGELOG-v4.0.0.md)
- **Phaser lists only WebGL and Canvas renderers.** Neither the README nor the 4.0.0 changelog mentions WebGPU. — [Phaser README](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/README.md); [CHANGELOG v4.0.0](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/changelog/v4/4.0/CHANGELOG-v4.0.0.md)
- **Phaser's own guidance on standard sprites:** fine for a few hundred, tens of thousands "starts to hurt", hundreds of thousands "simply won't work". The standard path computes each sprite's transform on the CPU every frame. — [Phaser: SpriteGPULayer performance (May 2026)](https://phaser.io/news/2026/05/phaser4-spritegpulayer-performance)
- **SpriteGPULayer** renders "one million sprites, up to 100x faster" in a single draw call, at 168 bytes per member. It is meant for simple, predictable objects such as snow, crowds and debris, not interactive objects, and it is limited to a single texture. TilemapGPULayer goes up to 4096×4096 tiles. This is a vendor claim: no FPS or device data was published. — [Phaser: SpriteGPULayer performance](https://phaser.io/news/2026/05/phaser4-spritegpulayer-performance)
- **Phaser 4.2.0 added Stencil, Mesh2D, CustomContext and cone lights.** 4.3.0 moved Graphics and Shapes to SDF rendering in WebGL; `sdfShapes: false` restores the old behaviour. — [GitHub releases](https://github.com/phaserjs/phaser/releases)
- **KAPLAY v4000 performance work:**
  - alpha.25: transforms and areas recalculate only when needed, and the grid broadphase was rewritten.
  - alpha.27: sprite repacking into a single shared texture.
  - alpha.27.1: fixed texture sync performance.

  — [KAPLAY releases](https://github.com/kaplayjs/kaplay/releases)

- **KAPLAY's optimization guide** recommends:
  - `offscreen({ destroy: true })` for short-lived objects.
  - `offscreen({ hide: true, pause: true })` for many objects outside the camera.
  - Drawing static decoration with `onDraw` + `drawSprite` instead of game objects.
  - Using `particles()` instead of spawning objects.

  It gives no benchmark numbers. — [KAPLAY optimization guide](https://kaplayjs.com/docs/guides/optimization/)

- **Anecdotal KAPLAY performance reports:**
  - A developer post-mortem says `maxFps: 60` slowly degraded performance while the debug counter still showed 60. They suspected text rendering.
  - itch.io commenters mention "some performance issues" and say `offscreen`/`collisionIgnore` helped.

  These are search-result snippets; the full post returned 404 when fetched. — [JSLegendDev Substack (search result)](https://jslegenddev.substack.com/p/what-caused-performance-issues-in); [itch.io post](https://itch.io/post/10165439)

### Inferences

- A SkiFree-style game has tens to low hundreds of trees, rocks, flags and NPCs on screen. That is "a few hundred" sprites, which is fine for both libraries. Phaser has more headroom (SpriteGPULayer for snow or background decoration) and more renderer features (filters, lighting).
- Phaser's per-frame CPU transform cost and KAPLAY's per-object component overhead both argue for recycling or culling objects that scroll off the top of the screen.

### Gaps

- I found no independent, like-for-like Phaser 4 vs KAPLAY benchmark (sprite count at 60 fps on the same hardware).
- KAPLAY's renderer batching internals are not documented in the pages I fetched.

## 4. Collision / physics fit

### Takeaway

Phaser's Arcade Physics is a close fit for a skier: AABB and circle bodies, `overlap()` with callbacks, collision categories, pooled groups, and a spatial tree. KAPLAY's `area()` and `onCollide()` cover the same needs with less code, and v4000 adds sensors and selectable broadphases.

### Cited Findings

- **Arcade body shapes:** a body is an axis-aligned rectangle that never rotates, or a circle via `setCircle(radius, ox, oy)`. Body size is set with `setSize`/`setOffset`. — [Phaser docs: Arcade Physics](https://phaser.io/oss/docs/phaser/concepts/physics/arcade)
- **Arcade collision APIs:**
  - `physics.add.collider(a, b, collideCb, processCb)` separates the objects.
  - `physics.add.overlap(...)` reports contact without separating.
  - `physics.overlap()` and `physics.collide()` are one-off boolean checks.
  - Collision categories and masks filter which pairs collide.

  — [Phaser docs: Arcade Physics](https://phaser.io/oss/docs/phaser/concepts/physics/arcade)

- **Arcade spatial tree:** the World uses a tree of bodies (`useTree` defaults to true; turn it off only with "more than about 5000 dynamic bodies"). From 4.3, group-vs-self collisions use the tree, and disabled bodies are left out of it, "so a large pool of disabled bodies costs little". — [Phaser docs: Arcade Physics](https://phaser.io/oss/docs/phaser/concepts/physics/arcade)
- **Arcade limits:** it doesn't handle rotating or stacked bodies well; the docs point to Matter for those. Phaser also bundles Matter.js. — [Phaser docs: Arcade Physics](https://phaser.io/oss/docs/phaser/concepts/physics/arcade); [Phaser README](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/README.md)
- **Arcade changes in Phaser 4.0 were bug fixes only**, so v3 Arcade knowledge carries over. Phaser 4.3 introduced breaking changes to Matter physics and camera lerp. — [CHANGELOG v4.0.0](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/changelog/v4/4.0/CHANGELOG-v4.0.0.md); [GitHub releases](https://github.com/phaserjs/phaser/releases)
- **KAPLAY collision basics:** `area()` adds a collider, `body()` adds physics, and `onCollide()` handles contacts. — [kaplayjs.com](https://kaplayjs.com/)
- **KAPLAY broadphase options:** "sap", "sapv" (for vertical scrollers), "grid" and "quadtree". The narrow phase can be "gjk" (default), "sat" or "box". — [KAPLAY optimization guide](https://kaplayjs.com/docs/guides/optimization/)
- **KAPLAY v4000 collision additions:** sensors (`isSensor`) and `isVisuallyColliding` in alpha.26; quadtree and sweep-and-prune options in alpha.24. — [KAPLAY releases](https://github.com/kaplayjs/kaplay/releases)

### Inferences

- Skier vs tree/rock/yeti is a pure overlap problem: no physical response is needed, only "crash" or "jump" state changes. Phaser `overlap()` on a pooled static group, or a KAPLAY `area()` + `onCollide` tag handler, are both trivial to set up.
- KAPLAY's "sapv" broadphase is designed for vertical scrolling, which matches downhill movement.

### Gaps

- No measured collision-throughput numbers for either library.

## 5. Input support (keyboard, mouse/pointer, gamepad, touch)

### Takeaway

Both libraries cover keyboard, pointer and gamepad. KAPLAY has a convenient unified "Buttons" binding API. Phaser's input system is broader and older, but I could not re-verify its gamepad and touch docs this session.

### Cited Findings

- **KAPLAY Buttons API:** a named action (such as `jump`) is bound to any mix of keys, gamepad buttons and mouse buttons. The API includes `onButtonPress`/`Down`/`Release`, `isButton*`, runtime `getButton`/`setButton`, and virtual `pressButton`/`releaseButton` for mobile. — [KAPLAY input guide](https://kaplayjs.com/docs/guides/input/)
- **Recent KAPLAY gamepad additions:**
  - alpha.23: chorded bindings and analog gamepad buttons.
  - alpha.28: gamepad `name`/`type`.
  - alpha.21: PS5 touchpad mapping.

  — [KAPLAY releases](https://github.com/kaplayjs/kaplay/releases)

- **KAPLAY touch fixes** landed in alpha.20. The input guide doesn't cover touch directly. — [KAPLAY releases](https://github.com/kaplayjs/kaplay/releases); [KAPLAY input guide](https://kaplayjs.com/docs/guides/input/)
- **The Phaser README mentions "input handling"** but doesn't list gamepad or touch. — [Phaser README](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/README.md)

### Inferences

- Phaser has had a unified pointer system (mouse and touch), a Keyboard plugin and a Gamepad plugin since v3. (Prior knowledge, not re-verified.)
- SkiFree's original control was "aim with the mouse". Both libraries can map pointer angle to skier heading.

### Gaps

- I did not fetch Phaser 4 input docs to confirm gamepad and multi-touch APIs in v4.

## 6. Audio support

### Takeaway

I could not confirm either library's audio stack from a fetched primary source this session.

### Cited Findings

- I found no fetched primary source describing Phaser or KAPLAY audio. The Phaser README and the KAPLAY input guide don't cover it. — [Phaser README](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/README.md); [KAPLAY input guide](https://kaplayjs.com/docs/guides/input/)

### Inferences

- Phaser has a Sound Manager with a WebAudio backend and an HTML5 Audio fallback, plus audio sprites. KAPLAY has `loadSound()`/`play()` with volume, speed, detune and looping, built on WebAudio. (Prior knowledge, not re-verified.)
- Either is enough for SFX and music in this game.

### Gaps

- Not verified against Phaser 4 or KAPLAY v4000 docs.

## 7. Camera follow and endless/procedural world support (pooling, chunking, tilemaps)

### Takeaway

Phaser offers more out of the box: pooled physics groups, a camera follow with lerp, tilemaps and GPU tilemap layers. KAPLAY offers a camera API and offscreen culling, but documents no pooling, so the team would write its own recycler. Neither library ships a ready "endless world" chunking system.

### Cited Findings

- **Phaser pooled groups:** a group with `maxSize` acts as a pool. `get(x, y)` returns an inactive member or creates one; members are revived with `enableBody(...)` and released with `disableBody(true, true)`. — [Phaser docs: Arcade Physics](https://phaser.io/oss/docs/phaser/concepts/physics/arcade)
- **Phaser world bounds and wrap:** `setBounds`, per-body bounds, and `wrap` with padding (wrap padding added in 4.3). — [Phaser docs: Arcade Physics](https://phaser.io/oss/docs/phaser/concepts/physics/arcade)
- **Phaser 4.3 includes breaking changes to camera lerp.** Standard camera properties (`scrollX`/`scrollY`/`zoom`) still work in v4. — [GitHub releases](https://github.com/phaserjs/phaser/releases); [CHANGELOG v4.0.0](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/changelog/v4/4.0/CHANGELOG-v4.0.0.md)
- **Phaser TilemapGPULayer** handles up to 4096×4096 tiles. — [Phaser: SpriteGPULayer performance](https://phaser.io/news/2026/05/phaser4-spritegpulayer-performance)
- **KAPLAY offscreen handling:** `offscreen({ destroy: true })` and `offscreen({ hide: true, pause: true })`. The guide recommends avoiding per-object create and destroy but describes no pooling API. — [KAPLAY optimization guide](https://kaplayjs.com/docs/guides/optimization/)
- **KAPLAY v4000:** alpha.26 made `worldPos`/`screenPos` properties. alpha.25 disabled direct `obj.pos.x += 1` mutation, and alpha.28 restored it. — [KAPLAY releases](https://github.com/kaplayjs/kaplay/releases)

### Inferences

- Endless downhill is simplest as "player moves down; spawn obstacle rows in chunks below the camera; recycle objects that pass above it". Phaser's `group.get()` and `disableBody()` map onto this directly. KAPLAY needs a hand-written pool or `offscreen({ destroy: true })` with periodic spawning.
- Camera follow exists in both: Phaser `camera.startFollow(sprite, ..., lerpX, lerpY)`, and KAPLAY `setCamPos`/`camPos` in v3001 (renamed in v4000). (Prior knowledge, not re-verified.)

### Gaps

- I did not fetch the camera API docs for either library. Treat the specific method names above as unverified.

## 8. TypeScript support, Vite templates, create-project CLI

### Takeaway

Both libraries ship their own `.d.ts` files and have an official scaffolding CLI. Phaser's types are generated from JSDoc (the library is written in JS), but it has an official Vite + TS template. KAPLAY is written in TypeScript, but it relies on a global-function style by default, and v4000 is reworking its generic typing.

### Cited Findings

- **Phaser ships types.** `package.json` declares `"types": "./types/phaser.d.ts"` (plus `matter.d.ts`) and ESM/CJS exports. Its only runtime dependency is `eventemitter3`. Measured from the [phaser@4.3.0 tarball](https://registry.npmjs.org/phaser/4.3.0)
- **Phaser's official CLI** is `npm create @phaserjs/game@latest` (latest 1.3.2, updated 2026-04-21), with a Web Bundler → Vite option. An April 2026 walkthrough uses it for Phaser 4 + Vite + TypeScript. — [phaserjs/create-game](https://github.com/phaserjs/create-game); [npm registry](https://registry.npmjs.org/@phaserjs%2fcreate-game); [Emanuele Feronato, 2026-04-17](https://emanueleferonato.com/2026/04/17/getting-started-with-phaser-4-vite-typescript-setup-using-the-official-create-game-app/)
- **The standalone `phaserjs/template-vite-ts` repo was listed at Phaser 3.90 / Vite 6.3.1 / TS 5.7.2.** It may lag behind the CLI output. — [ecosyste.ms listing](https://awesome.ecosyste.ms/projects/github.com%2Fphaserjs%2Ftemplate-vite-ts)
- **KAPLAY ships types** at `./dist/doc.d.ts` for both ESM and CJS. `kaplay/global` exposes the global functions. Measured from the [kaplay tarballs](https://registry.npmjs.org/kaplay)
- **KAPLAY's README** says to use `import "kaplay/global"` or tsconfig `types` for the globals, and warns that publishers may prefer to avoid globals. The site says "Strong support for TypeScript included." — [KAPLAY README](https://raw.githubusercontent.com/kaplayjs/kaplay/master/README.md); [kaplayjs.com](https://kaplayjs.com/)
- **KAPLAY's CLI** is `npx create-kaplay my-game`, which starts Vite at localhost:5173. create-kaplay is at 3.1.6, with a 3.0.0-beta.9 `next` tag (updated 2026-12-08). — [KAPLAY README](https://raw.githubusercontent.com/kaplayjs/kaplay/master/README.md); [npm registry](https://registry.npmjs.org/create-kaplay)
- **KAPLAY v4000 typing changes:**
  - alpha.22 added scene typing via `kaplayTypes()`, and `KAPLAYCtx` dropped its generics (they moved to `KAPLAYCtxT`).
  - alpha.24 added `fixedUpdateMode`/`maxTimeStep`.

  — [KAPLAY releases](https://github.com/kaplayjs/kaplay/releases)

### Inferences

- For a team of TypeScript web developers, Phaser's class-based Scene model with typed game objects is familiar, and its typings are mature and broad.
- KAPLAY's component-tag style (`add([sprite(), area(), "tree"])`) is concise, but its types are looser (tags are strings, and comp composition is inferred), and they are changing across v4000 alphas.

### Gaps

- I did not verify which TypeScript template options create-kaplay 3.1.6 offers.

## 9. Bundle size and tree-shaking

### Takeaway

KAPLAY is about 4–6x smaller: about 70 KB gzip for v3001 and about 110 KB gzip for v4000-alpha.28. Phaser 4.3 is about 409 KB gzip, or 375 KB for the Arcade-only build. Neither library tree-shakes meaningfully, because both ship one prebuilt bundle.

### Cited Findings

Measured on 2026-12-18 by gzip -9 of the npm tarball dist files ([phaser@4.3.0](https://registry.npmjs.org/phaser/4.3.0), [kaplay](https://registry.npmjs.org/kaplay)):

| File                                                                                           | Raw         | Gzip                |
| ---------------------------------------------------------------------------------------------- | ----------- | ------------------- |
| phaser 4.3.0 `phaser.esm.min.js`                                                               | 1,562,034 B | 408,946 B (~400 KB) |
| phaser 4.3.0 `phaser-arcade-physics.min.js`                                                    | 1,450,303 B | 375,334 B (~367 KB) |
| phaser 4.3.0 `phaser.esm.js` (the unminified ESM file the package's `import` export points to) | 9,560,056 B | 1,638,337 B         |
| kaplay 3001.0.19 `kaplay.mjs`                                                                  | 188,534 B   | 69,494 B (~68 KB)   |
| kaplay 4000.0.0-alpha.28 `kaplay.mjs`                                                          | 310,899 B   | 110,032 B (~107 KB) |

- **The Phaser README states** 1.49 MB raw / 401 KB gzip for `phaser.min.js` and 1.38 MB / 369 KB for the Arcade build. That is consistent with the measurements above. It also says unneeded features can be excluded through a custom build (for example `src/phaser-no-3d.js`). — [Phaser README](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/README.md)
- **Neither package's `package.json` declares `sideEffects`.** Phaser's ESM entry is a single prebuilt `dist/phaser.esm.js`, and KAPLAY's is a single `dist/kaplay.mjs`. Measured — tarballs above

### Inferences

- Bundlers can't strip unused Phaser subsystems from the single ESM file. To trim it, you need a custom Phaser build or the Arcade-only dist.
- Both sizes are acceptable for a web game. KAPLAY's advantage matters mainly for instant-load or mobile-on-slow-network goals.

### Gaps

- Bundlephobia was not consulted. The numbers above are direct measurements instead.

## 10. Docs quality, examples, community, onboarding for non-game web devs

### Takeaway

Phaser has by far the larger body of learning material: thousands of examples, hundreds of tutorials and a free book. KAPLAY is easier to grasp in its first hour thanks to a tiny API and an in-browser playground, but it has a much smaller community.

### Cited Findings

- **Phaser learning material:**
  - 2,760 examples (some sections say "over 2,700") and more than 300 tutorials.
  - 12 guides and 269 Game Mechanics tutorials.
  - A free 500-page book, _Phaser by Example_.
  - API docs covering 3.88.2 through 4.3.0.
  - Integrations with 40+ front-end frameworks (React, Vue, ...).
  - Community on Discord, Reddit and a Discourse forum.

  — [Phaser README](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/README.md)

- **Phaser ships AI-agent skills** via `npx skills add phaser.io`. — [Phaser README](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/README.md)
- **Phaser has an official "Phaser 4 Rendering Concepts" tutorial** and a v3→v4 Migration Guide. — [Phaser tutorial](https://phaser.io/tutorials/phaser-4-rendering-concepts); [CHANGELOG v4.0.0](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/changelog/v4/4.0/CHANGELOG-v4.0.0.md)
- **KAPLAY learning material:**
  - Guides on installation, basics and components.
  - An API reference and a blog.
  - The KAPLAYGROUND web editor with "more than 90 examples".
  - A Discord server ([invite](https://discord.gg/aQ6RuQm3TF)).

  — [KAPLAY README](https://raw.githubusercontent.com/kaplayjs/kaplay/master/README.md); [kaplayjs.com](https://kaplayjs.com/)

- **KAPLAY's docs default to v3001.0.19**, with v4000 as an alternative. — [KAPLAY optimization guide](https://kaplayjs.com/docs/guides/optimization/)

### Inferences

- For web developers with no game experience, KAPLAY reaches "something on screen" fastest. Phaser's scale of examples matters more once the team needs specific mechanics such as pooling, cameras, tweens, particles and scene transitions.
- The 2,700+ examples are a large mix of v3 and v4. Some v3 examples break on v4 (see section 11), which can confuse newcomers.

### Gaps

- I could not get Discord member counts for either community (the invite API was blocked).

## 11. Known pain points and recent breaking changes

### Takeaway

Phaser 4 is a renderer rewrite. Most gameplay-level APIs survive, but rendering-related APIs and some of 4.3's defaults broke. KAPLAY v4000 has breaking changes in almost every alpha, so pinning an alpha is risky for a team.

### Cited Findings

- **Phaser 3→4 removals:**
  - The Pipeline system was replaced by RenderNodes.
  - FX and BitmapMask were replaced by Filters.
  - The Mesh/Plane objects and the OBJ loader were removed.
  - `Geom.Point` became `Vector2`.
  - `setTintFill()` was removed.
  - `Math.PI2` was removed, and `Math.TAU` now equals 2π.
  - Texture coordinates are now Y-up (GL orientation).
  - `DynamicTexture`/`RenderTexture` need an explicit `render()`.
  - Spine 3/4 plugins are no longer updated.

  — [CHANGELOG v4.0.0](https://raw.githubusercontent.com/phaserjs/phaser/HEAD/changelog/v4/4.0/CHANGELOG-v4.0.0.md)

- **Phaser 4.3.0 breaking changes:**
  - Matter physics.
  - Camera lerp.
  - Timeline completion.
  - Graphics/Shapes now use SDF rendering (`sdfShapes: false` restores the old behaviour).
  - Loader `maxRetries` default raised from 2 to 5.
  - Self-shadow parameter order.

  — [GitHub releases](https://github.com/phaserjs/phaser/releases)

- **KAPLAY v4000 breaking changes by release:**

  | Release    | Breaking change                                                                                                                                     |
  | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
  | alpha.20   | `loadPedit` removed                                                                                                                                 |
  | alpha.21   | `tagsAsComponents` renamed to `tagComponentIds`                                                                                                     |
  | alpha.22   | `KAPLAYCtx` generics moved to `KAPLAYCtxT`                                                                                                          |
  | alpha.23   | `onShow`/`onHide` renamed to `onTabShow`/`onTabHide`                                                                                                |
  | alpha.25   | direct `pos.x +=` disabled (restored in alpha.28)                                                                                                   |
  | alpha.26   | `worldPos`/`screenPos` became properties                                                                                                            |
  | alpha.27   | `SpriteData.tex` removed; draw order changed                                                                                                        |
  | alpha.27.1 | `LoadSpriteOpt.frames` uses pixel coordinates                                                                                                       |
  | alpha.28   | `RNG` config changed, `debugKey` replaced by `debugButtons`, `RotationConstraintComp.scale` renamed to `ratio`, `onHide`/`onShow` semantics changed |

  — [KAPLAY releases](https://github.com/kaplayjs/kaplay/releases)

- **Anecdotal KAPLAY performance issues:** a slowdown with `maxFps` and text rendering. — [JSLegendDev (search snippet)](https://jslegenddev.substack.com/p/what-caused-performance-issues-in)
- **Phaser's single-file bundle is about 400 KB gzip** and isn't tree-shakeable. See section 9.

### Inferences

- If Phaser is chosen, start directly on 4.3.x and ignore v3-only tutorials that rely on pipelines, FX or masks. A SkiFree-like game barely touches those areas.
- If KAPLAY is chosen, use stable 3001.0.19 (unchanged since June 2025) and accept a later migration, or pin an exact v4000 alpha and budget time for upgrade churn.

### Gaps

- No published post-mortems yet on large Phaser 4 production games. It has been stable for only about 8 months.

## Summary comparison (all from the sections above)

| Criterion            | Phaser 4.3.0                                                      | KAPLAY 3001.0.19 / 4000-alpha.28                  |
| -------------------- | ----------------------------------------------------------------- | ------------------------------------------------- |
| Latest release       | 2026-12-10 (stable)                                               | Stable 2025-06-15; alpha 2026-12-08               |
| Stars / open issues  | 41,090 / 3 (+17 PRs)                                              | 1,862 / 58 (+15 PRs)                              |
| npm weekly downloads | ~874K                                                             | ~18K                                              |
| Backer               | Phaser Studio Inc.                                                | Volunteer team + small sponsors                   |
| License              | MIT                                                               | MIT                                               |
| Renderer             | WebGL (new RenderNode architecture), Canvas deprecated, no WebGPU | WebGL                                             |
| Physics              | Arcade (AABB/circle, overlap, tree, pooled groups) + Matter       | `area`/`body`, `onCollide`, selectable broadphase |
| Pooling              | Built-in (`group.get`/`disableBody`)                              | None documented; use `offscreen`                  |
| Types                | Ships `phaser.d.ts` (generated from JSDoc)                        | Ships `doc.d.ts` (TS source); globals by default  |
| CLI                  | `npm create @phaserjs/game` (Vite option)                         | `npx create-kaplay` (Vite)                        |
| Gzip size            | ~400 KB full / ~367 KB Arcade build                               | ~68 KB (3001) / ~107 KB (4000α)                   |
| Learning material    | 2,700+ examples, 300+ tutorials, book                             | 90+ playground examples                           |
| Stability risk       | Renderer-level breaks in 4.0 and 4.3                              | Breaks in almost every v4000 alpha                |
