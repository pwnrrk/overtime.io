# Overtime.io

A 2D platformer game built with React, TypeScript and Vite. The game is drawn on an HTML canvas; React only hosts the canvas and a small UI overlay.

The project is in an early stage. There is one test level (`Practice`) with a player, ground, gems and boxes.

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Other scripts:

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the Vite dev server                      |
| `npm run build`   | Type-check with `tsc -b`, then build with Vite |
| `npm run lint`    | Run ESLint                                     |
| `npm run preview` | Serve the production build locally             |
| `npm test`        | Run the unit tests in `tests/` (Node 22.6 or newer, no extra packages) |

The app is configured with the base path `/overtime.io` (see `vite.config.ts`).

## Controls

| Action | Keys                              |
| ------ | --------------------------------- |
| Move   | `A` / `D` or `ArrowLeft` / `ArrowRight` |
| Jump   | `W`, `Space` or `ArrowUp`         |
| Double jump | Press jump again in the air (once per jump) |

The overlay has these debug controls: **Re-spawn**, **Hit**, **Toggle Collision Box**, and **Skin 1** / **Skin 2** / **Skin 3**.

## Character system

The player is drawn by an `Animator` (`src/scripts/characters/`) from sprite sheets in `src/assets/1 Main Characters`. Sheets only face right; the animator flips them when the player faces left.

- **Skins:** three character skins, switched with the Skin buttons. The choice is saved in `localStorage` (key `overtime.skin`) and restored on load.
- **Actions:** idle, run, jump, fall, double jump and hit. The **Hit** button triggers the hit animation and briefly locks movement; there are no enemies or traps yet.
- **Spawn effects:** the player fades in at the start and on Re-spawn (fades out where they stand, then reappears at the spawn point). While an effect plays the player cannot move or collide.
- **Adding a skin:** add the id to `SKIN_IDS` in `skins.ts` and one entry to `characters` in `characters.ts` (same sheet names and frame counts as the existing skins).
- **Not done yet:** wall jump (the `Wall_Jump` sheets are unused).

## Project structure

```
src/
  App.tsx, engine.ts        React entry and the `useEngine` hook (starts the game loop)
  scripts/
    engines/                Game loop and the base Engine class
    levels/                 Level base class and the Practice level
    layers/                 Background and ground layers
    objects/                Player, Box, Gem, Checkpoint
    characters/             Animator, skin registry and skin storage
    states/player/          Player state machine (idle, run, jump, double jump, fall, hit, appear/disappear)
    misc/                   Collision, input, air-jump rules and helpers
  assets/                   Sprites, tiles and Tiled maps
tests/                      Unit tests (node:test) for the pure logic
```

## Assets

Art assets come from a free Craftpix pack. `src/assets/License.txt` links to its license terms.
