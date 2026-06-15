# Design: Scaffold Astro Project

## Technical Approach

Greenfield scaffold for a static Astro landing page with Tailwind 4 (CSS-first, no config file) and GSAP animations. The build chain is: `astro.config.mjs` → Vite with `@tailwindcss/vite` plugin → Tailwind 4 processes `src/styles/global.css` → GSAP bundled from local ESM files via `src/lib/gsap.ts` barrel. All pages render statically to `dist/` for Cloudflare Pages deployment.

## Architecture Decisions

| Decision | Choice | Alternatives | Rationale |
|----------|--------|-------------|-----------|
| Tailwind integration | `@tailwindcss/vite` plugin | `@astrojs/tailwind` (deprecated) | Official path for Tailwind 4; astro integration is unmaintained |
| GSAP delivery | Copy ESM files to `src/lib/gsap/` | Vite alias, CDN, npm package | Zero external deps; self-contained; no network dependency for animations |
| GSAP barrel file | Single `src/lib/gsap.ts` with `registerPlugin` | Per-component registration | Prevents duplicate registration; single source of truth; Vite deduplicates anyway |
| Font loading | Google Fonts CDN with `<link rel="preconnect">` | Self-hosted, `@font-face` | Simplest for placeholder phase; swap to self-hosted if performance demands |
| TypeScript config | `astro/tsconfigs/strict` + path aliases | Default, loose | Strict from day one prevents runtime surprises; aliases match Astro conventions |
| Output mode | `output: 'static'` | Server, hybrid | Landing page has no server-side logic; static = free CDN caching |

## Data Flow

```
src/styles/global.css ──→ @tailwindcss/vite ──→ Compiled CSS in <head>
         │
    @theme tokens (colors, fonts)
         │
         ▼
src/components/*.astro ──→ Tailwind utility classes ──→ Rendered HTML

src/lib/gsap.ts ──→ <script> tags in components ──→ Client-side animations
    │
    ├── gsap (core)
    ├── ScrollTrigger (plugin)
    └── ScrollToPlugin (if present)
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `package.json` | Create | Dependencies (astro, tailwindcss, @tailwindcss/vite, typescript) and scripts |
| `astro.config.mjs` | Create | Astro config with `output: 'static'` and Tailwind Vite plugin |
| `tsconfig.json` | Create | Extends `astro/tsconfigs/strict`, path aliases for @components, @layouts, @lib, @styles |
| `src/env.d.ts` | Create | `/// <reference types="astro/client" />` type reference |
| `src/styles/global.css` | Create | `@import "tailwindcss"` + `@theme` tokens (colors, fonts, spacing) |
| `src/layouts/BaseLayout.astro` | Create | HTML5 shell: meta, preconnect fonts, global CSS import, slot for content |
| `src/pages/index.astro` | Create | Entry page importing BaseLayout, 7 placeholder sections with IDs |
| `src/lib/gsap/` | Create | Copied GSAP ESM files (index.js, gsap-core.js, ScrollTrigger.js, Observer.js, CSSPlugin.js) |
| `src/lib/gsap.ts` | Create | Barrel: imports from local ESM, registers plugins, re-exports |
| `src/components/.gitkeep` | Create | Preserve empty components dir |
| `src/lib/animations/.gitkeep` | Create | Preserve empty animations dir |
| `public/favicon.svg` | Create | Simple SVG icon (scissors motif, gold accent #B8963E) |
| `public/robots.txt` | Create | Default allow-all rules |

## Interfaces / Contracts

### Tailwind 4 @theme Tokens

```css
@import "tailwindcss";

@theme {
  --color-bg: #0A0A0A;
  --color-bg-secondary: #1A1816;
  --color-gold: #B8963E;
  --color-text: #F5F0E8;
  --color-text-secondary: #8A8580;
  --font-display: "Playfair Display", serif;
  --font-body: "DM Sans", sans-serif;
}
```

Generates: `bg-bg`, `bg-bg-secondary`, `bg-gold`, `text-text`, `text-text-secondary`, `font-display`, `font-body`.

### GSAP Barrel File

```ts
import { gsap } from "./gsap/index.js";
import { ScrollTrigger } from "./gsap/ScrollTrigger.js";
gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
```

Components import via: `import { gsap } from "../../lib/gsap"` (inside `<script>` tags only).

### BaseLayout Interface

```astro
---
interface Props { title: string; description?: string; }
const { title, description = "..." } = Astro.props;
---
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{title}</title>
  <meta name="description" content={description} />
  <!-- Google Fonts preconnect + CSS links -->
  <!-- global.css imported via import -->
</head>
<body class="bg-bg text-text font-body">
  <slot />
</body>
</html>
```

## Implementation Order

| Phase | Files | Dependency |
|-------|-------|-----------|
| 1. Foundation | `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/env.d.ts` | None — run `npm install` after |
| 2. Styling | `src/styles/global.css` | Phase 1 (Tailwind plugin must be configured) |
| 3. GSAP | `src/lib/gsap/*` (copy ESM), `src/lib/gsap.ts` | Phase 1 (Vite must resolve imports) |
| 4. Layout | `src/layouts/BaseLayout.astro` | Phase 2 (needs global.css) |
| 5. Page | `src/pages/index.astro`, `public/favicon.svg`, `public/robots.txt` | Phase 4 (needs BaseLayout) |
| 6. Structure | `.gitkeep` files in components/ and animations/ | Phase 1 (directories created with scaffold) |

**Critical integration point**: Phase 2 and 3 are independent of each other but both depend on Phase 1. Phase 4 depends on Phase 2. Phase 5 depends on Phase 4. The GSAP ESM copy must happen before any component tries to import from `src/lib/gsap`.

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Build | `npm run build` succeeds | Run build, verify `dist/` output |
| Dev server | `npm run dev` starts | Verify accessible at localhost:4321 |
| CSS | Tailwind classes render | Inspect browser DevTools for compiled CSS |
| GSAP | Imports resolve | Build succeeds with GSAP barrel import |
| Fonts | Google Fonts load | Network tab shows font files loaded |

No test runner configured — verification is manual build + browser check.

## Migration / Rollout

No migration required. Greenfield project — all files are new.

## Open Questions

- None. All decisions resolved via exploration and specs.
