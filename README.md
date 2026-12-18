# Shamrock Shred

An original top-down downhill chase game for the browser, built with **Phaser 4** and **TypeScript**.

> Robert merged some code that broke production. Hunter, his manager, saw the alerts, and he's coming
> down the mountain after Robert on a snowball.
> Carve down an endless, seeded mountain. Jump the hazards you'd otherwise hit, land spins to fill
> your **tailwind**, and boost away from a snowball that grows every time it swallows a tree.

Shamrock Shred is a _spiritual successor_ to classic 90s downhill games. It has its own name,
characters, art, rules and courses. See [docs/research.md](docs/research.md) for the background and
[docs/creative-brief.md](docs/creative-brief.md) for the design.

**Play it:** https://sebastianalturckcarlos.github.io/shamrock-shred/

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

Requires Node 22+. This repo's `.npmrc` pins the public npm registry.

| Script              | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `npm run dev`       | Vite dev server with hot reload                                 |
| `npm run build`     | Type-check, then build to `dist/` (static files; host anywhere) |
| `npm run preview`   | Serve the production build                                      |
| `npm test`          | Vitest unit tests for the game rules (`src/core`)               |
| `npm run lint`      | ESLint                                                          |
| `npm run typecheck` | `tsc --noEmit`                                                  |
| `npm run format`    | Prettier                                                        |

### URL options

| Param            | Effect                                                                            |
| ---------------- | --------------------------------------------------------------------------------- |
| `?seed=anything` | Play a specific course. Same seed, same mountain: share it with a teammate.       |
| `?autostart`     | Skip the title screen.                                                            |
| `?debug`         | Exposes the scene as `window.shred` for console poking and automated smoke tests. |

## How to play

| Action        | Keyboard                        | Mouse                                                 |
| ------------- | ------------------------------- | ----------------------------------------------------- |
| Steer         | ← / → or A / D                  | Aim the pointer (above the rider means stop sideways) |
| Tuck (faster) | ↓ or S                          |                                                       |
| Brake         | ↑ or W                          |                                                       |
| Jump / spin   | Space (hold in the air to spin) | Left button (hold to spin)                            |
| Boost         | Shift (spends tailwind)         | Right button                                          |
| Pause / mute  | P or Esc / M                    |                                                       |

- **Crash hazards** (dark and angular: trees, rocks, stumps) stop you on the ground, but score points if you clear them in the air.
- **Slow hazards** (round: drifts, flags) halve your speed.
- **Launchers** (bright with a chevron: ramps, bumps) throw you into the air. Ramps throw you higher the faster you hit them.
- **Spins:** land a full rotation for big points and tailwind. Land mid-spin and you wipe out.
- **Hunter's commentary:** Hunter, Robert's manager, messages Robert during the chase ("Did you merge that PR?"), with a chat ping each time. Robert never talks on his own: every line he says is a snarky reply to Hunter. Edit both in `src/config/banter.ts`.
- **Robert's status card** (top left) reacts to the run:
  - **Away** when Hunter asks for something.
  - **Inactive** when a bug is deployed (a crash or wipeout).
  - **Out to lunch** when a support ticket comes in (a drift or flag slows him down).
  - **In a meeting** while paused, and **Offline** when caught.
- **Tea** (a cup with a green band): Robert skis past it, but if Hunter's snowball rolls over it he stops for a 1.5 s tea break. Lead him into tea to buy time.
- **Leaderboard** (top right, always visible; press **L** to hide or show it): type your name once and every finished run is posted automatically. It shows each player's best run. After getting caught, use **Ride again** (Enter) or **Main menu** (Esc).
- **Incident ticket:** getting caught ends the run with an incident report. It shows the ticket number and severity (SEV-3 to SEV-1, by how long you lasted), stats, both characters' last words, and action items.
- **Hunter (the chaser):** a rumble and an arrow warn you at 700 m, and the snowball arrives at 800 m. It speeds up over time, grows as it swallows obstacles, and shrinks and stalls when it hits rocks. A big enough jump sails over it. If it catches you, the run ends.

## Project layout

```
src/
  core/        Game rules: pure TypeScript, no Phaser import (enforced by ESLint)
    tuning.ts    every gameplay number in one place
    rng.ts       seeded PRNG and hashing
    world.ts     obstacle types, seeded chunk generation, fairness rule
    skier.ts     movement, jumps, spins, contacts
    chaser.ts    the snowball: warn, spawn, chase, grow and shrink, leash, catch
    scoring.ts
    status.ts    Robert's chat status (Away, Inactive, Out to lunch...)
    incident.ts  the game-over incident ticket
    *.test.ts    Vitest specs
  game/        Phaser layer: rendering, input, audio
    scenes/      BootScene (textures) and RunScene (the game)
    textures.ts  placeholder art drawn in code
    input.ts     keyboard and mouse to SkierInput
    audio.ts     procedural Web Audio SFX
  config/
    characters.ts  display names, colors, game-over lines
    banter.ts      what Hunter and Robert say to each other
    incident.ts    action items for the game-over incident ticket
docs/
  research.md        deep-research report: original mechanics, genre, library choice
  creative-brief.md  design options and decisions
  research-notes/    raw research notes with sources
public/assets/       drop real art and audio here
```

### Architecture rules

1. **Rules stay engine-free.** Everything in `src/core` is plain TypeScript that runs in Node and is unit-tested. Phaser lives only in `src/game`, which keeps an engine swap (for example to Excalibur) a rendering-layer job.
2. **Fixed timestep (60 Hz) and seeded generation.** Given the same seed and inputs, a run is identical. That is the foundation for daily runs and ghost replays.
3. **Fairness rule.** Each chunk is a grid of cells with at most one obstacle each, inset from the cell edges, so there is always a gap wider than the rider. This is covered by a test.
4. **Tune in one place.** Change `src/core/tuning.ts`, not magic numbers in scenes.

### Swapping in real art

Textures are generated at boot in `src/game/textures.ts` under the keys in `TEX`. To use real art:

- put the files in `public/assets/`
- load them in `BootScene.preload()` with the same keys
- remove the matching `bake(...)` call

## Roadmap

- **v0.1 (this):** endless seeded run, analog steering, three hazard classes, jumps and spins, crash and recover, the Chaser, tailwind boost, HUD, local best score.
- **v0.2:** parcels and cabin deliveries with 3 rotating goals; the Express Route gates mode; touch and gamepad controls.
- **v0.3:** Air Mail trick park; Daily Dispatch (date seed), shared leaderboard and ghost replays.
- **Ongoing:** original art and music; biomes and weather mutators; accessibility options (remapping, reduced motion, a gentler Chaser).

## Credits and originality

All code, art and audio in this repo are original. The research notes cite the classic genre only
for design analysis. Do not add code, sprites, sounds or data from other games.

## Leaderboard setup (Supabase)

The leaderboard is shared through a free [Supabase](https://supabase.com) table. Without one it falls back to a per-browser board.

1. Create a Supabase project and apply the table in [`supabase/migrations/`](supabase/migrations): run `npx supabase link --project-ref <ref>` then `npx supabase db push`, or paste the SQL into the dashboard's SQL Editor.
2. In GitHub, go to Settings → Secrets and variables → Actions → **Variables** and add `SUPABASE_URL` (the Project URL) and `SUPABASE_ANON_KEY` (the anon public key). The anon key is meant to be public: row-level security only lets it read scores and add new ones.
3. Re-run the deploy workflow, or push to `main`.

For local dev, put the same values in `.env.local` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
