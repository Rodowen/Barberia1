# Tasks: Scaffold Astro Project

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | ~310 |
| 400-line budget risk | Low |
| Chained PRs recommended | No |
| Suggested split | Single PR |
| Delivery strategy | ask-on-risk |
| Chain strategy | size-exception |

Decision needed before apply: No
Chained PRs recommended: No
Chain strategy: size-exception
400-line budget risk: Low

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| 1 | Full scaffold | PR 1 | All files in one PR; under 400 lines |

## Phase 1: Project Foundation

- [x] 1.1 Create `package.json` with `"type": "module"`, scripts (`dev`, `build`, `preview`), deps (`astro` 5.x+), devDeps (`tailwindcss`, `@tailwindcss/vite`, `typescript`)
- [x] 1.2 Create `astro.config.mjs` with `defineConfig`, `output: 'static'`, `@tailwindcss/vite` in Vite plugins
- [x] 1.3 Create `tsconfig.json` extending `astro/tsconfigs/strict`, path aliases (`@components/*`, `@layouts/*`, `@lib/*`, `@styles/*`), include `.astro/types.d.ts`, exclude `dist/`
- [x] 1.4 Create `src/env.d.ts` with `/// <reference types="astro/client" />`

## Phase 2: Tailwind 4 Styling

- [x] 2.1 Create `src/styles/global.css` with `@import "tailwindcss"` and `@theme` block: colors (`--color-bg`, `--color-bg-secondary`, `--color-gold`, `--color-text`, `--color-text-secondary`), fonts (`--font-display`, `--font-body`)
- [x] 2.2 Add utility classes to `global.css`: `.section-padding`, `.container-width`, `.gold-gradient`

## Phase 3: GSAP Integration

- [x] 3.1 Create `src/lib/gsap/` directory and copy ESM files from `D:\Desarrollo\Proyectos\_libs\gsap-public\esm\`: `gsap-core.js`, `ScrollTrigger.js`, `index.js`, `Observer.js`, `CSSPlugin.js`
- [x] 3.2 Create `src/lib/gsap.ts` barrel file: import `gsap` and `ScrollTrigger` from `./gsap/index.js`, call `gsap.registerPlugin(ScrollTrigger)`, export both

## Phase 4: Layout & Structure

- [x] 4.1 Create `src/layouts/BaseLayout.astro`: HTML5 shell with `<meta charset>`, `<meta viewport>`, title/description props, Google Fonts preconnect + CSS links, global.css import, `<body class="bg-bg text-text font-body">`, `<slot />`
- [x] 4.2 Create `src/components/.gitkeep` and `src/lib/animations/.gitkeep` to preserve empty directories

## Phase 5: Landing Page & Assets

- [x] 5.1 Create `src/pages/index.astro`: import BaseLayout, render 7 placeholder sections (`hero`, `services`, `gallery`, `location`, `offers`, `hours`, `footer`) with `id` attributes and minimal semantic HTML
- [x] 5.2 Create `public/favicon.svg`: simple scissors motif SVG using gold accent `#B8963E`
- [x] 5.3 Create `public/robots.txt`: default allow-all rules

## Phase 6: Verification

- [x] 6.1 Run `npm install` — verify no dependency errors
- [x] 6.2 Run `npm run build` — verify `dist/` output produced, no build errors
- [ ] 6.3 Run `npm run dev` — verify server accessible at `localhost:4321`
- [ ] 6.4 Verify Tailwind classes compile (inspect DevTools for compiled CSS)
- [x] 6.5 Verify GSAP imports resolve (build succeeds with barrel import)
- [ ] 6.6 Verify Google Fonts load (network tab shows font files)
