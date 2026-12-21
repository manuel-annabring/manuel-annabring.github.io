# CLAUDE.md – Working Agreement & Project Context

3D portfolio by Manuel Annabring: an advertising column (Litfaßsäule) covered in posters, built with Three.js via React Three Fiber. Deployed to GitHub Pages (CI workflow in the repo).

## Language

- **Everything in the repo is in English**: code, comments, identifiers, commit messages, docs (including this file and `SPEC.md`), PR text.
- This applies regardless of the language used in chat or voice. Manuel may speak German; replies in chat can follow his language, but anything written to the repo stays English.

## Working mode

- **Claude writes the code**; Manuel reads along, understands it and makes the decisions. (Earlier commits were written by Manuel himself; from now on this mode applies.)
- **The goal is learning, not speed.** This is Manuel's first real three.js project after the Three.js Journey course. Before writing code for a new step, discuss it and agree on sub-steps together; the checklist in `SPEC.md` stays rough on purpose.
- **Small iterations**: one step from `SPEC.md` at a time, small enough that the diff and the scene can be reviewed in a few minutes.
- **Per iteration**:
  1. Pick the next step from the checklist in `SPEC.md`.
  2. Write the code and commit it on the working branch.
  3. Briefly explain what the code does and why (files, key ideas, especially for shaders).
  4. Provide a screenshot of the scene when no local browser is available.
  5. Wait for Manuel's feedback, then adjust, or tick the step off in `SPEC.md`.
- Do not implement several checklist items at once. No unrequested refactoring.
- Commit messages follow the history's style (`feat:`, `perf:`, `ci:`). No PR unless explicitly requested.

## Tech stack

- Vite, React 19, TypeScript (strict), `@react-three/fiber`, `@react-three/drei`, `three`, `leva` (debug controls)
- ESLint with `typescript-eslint` (`npm run lint`), type check with `npm run typecheck`, build with `npm run build`, dev server with `npm run dev`

## Project layout (`src/`)

- `App.tsx`, `Experience.tsx`, `main.tsx`: entry point and canvas
- `column/`: the advertising column (body, cap, base, config, hook)
- `content/`: posters (image and text posters, data in `posters.ts`, layout in `posterConfig.ts`) and accessible links
- `scene/`: lights, shadows, intro camera, controls, layout, `sceneConfig.ts`
- `street/`: the ground around the column (sidewalk, curb, road, center line, `streetConfig.ts`)
- `public/`: posters as WebP, font (Archivo Black), HDR environment, paper texture

## Conventions

- One component per file; configuration values live in `*Config.ts` instead of being hardcoded.
- New scene parts get their own folder under `src/` (e.g. `src/street/`, `src/snow/`), like `column/`.
- Shaders live in their own files/modules, with short comments explaining each uniform and step.
- Assets: images as WebP, keep them small. Mobile performance matters.
- Do not degrade the accessibility of the links (`AccessibleLinks`).
- All code is TypeScript (`.ts` / `.tsx`); no new `.js` / `.jsx` files. Avoid `any`; give props and config objects real types.
- Before every commit run `npm run lint` and `npm run typecheck`; before larger steps also run `npm run build`.
- Do not commit `package-lock.json` changes caused by `npm install` in the container (older npm versions strip `libc` entries). Revert unintended changes.
