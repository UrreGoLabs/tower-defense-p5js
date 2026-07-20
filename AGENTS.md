# AGENTS.md

Browser tower-defense game. TypeScript + [p5.js 2.0](https://beta.p5js.org/) (instance mode), bundled with Vite. No framework, no backend.

## Commands

- `npm run dev` — Vite dev server (hot reload)
- `npm run build` — type-check (`tsc`) then production build
- `npm run preview` — serve the built output

There are no tests. Verify changes by running `npm run build` (catches type errors) and playing the game via `npm run dev`.

## Layout

- `src/main.ts` — p5 entry point; wires setup/draw/input to `System`
- `src/system.ts` — game orchestrator (owns entities, game loop, click handling)
- `src/{tower,enemy,bullet,level,damage-text,upgrade-modal}.ts` — game entities
- `src/hud/` — on-screen UI (life, level progress)
- `index.html` / `css/` — page shell and styles

## Conventions

- One class per entity file; entities expose `update()` and/or `draw(p)`. `System` drives them from p5's `draw` loop.
- **A file never holds both a class and module-level constants.** When a class needs constants, make a folder: the class in `<name>/<name>.ts` and its constants in `<name>/constants.ts` (e.g. `level/level.ts` + `level/constants.ts`). Inline literals inside methods are fine — this is only about top-level `const` declarations.
- Relative imports include the `.ts` extension (bundler mode). Use `import type` for type-only imports (`verbatimModuleSyntax` is on).
- `tsconfig` flags `noUnusedLocals`/`noUnusedParameters` — no dead variables.
- Match the surrounding style: small classes, no external deps beyond p5, no abstractions until a second use case exists.
