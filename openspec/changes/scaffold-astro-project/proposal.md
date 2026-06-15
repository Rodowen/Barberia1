# Proposal: Scaffold Astro Project

## Intent

Initialize the Barberia1 project from scratch. This is the foundational scaffolding — every subsequent feature (landing page, services, admin panel) builds on top of this structure. Without it, no other change can proceed.

## Scope

### In Scope
- Astro project initialization with TypeScript strict mode
- Tailwind CSS 4 integration via `@tailwindcss/vite` plugin (NOT `@astrojs/tailwind`)
- GSAP ESM files copied to `src/lib/gsap/` (self-contained, zero external dependencies)
- GSAP barrel file `src/lib/gsap.ts` with `registerPlugin` for ScrollTrigger/ScrollToPlugin
- Google Fonts CDN integration (Playfair Display + DM Sans)
- Base layout with meta tags, favicon, and font preconnect
- Project directory structure: `src/components/`, `src/layouts/`, `src/lib/`, `src/pages/`
- `package.json` with correct dependencies and scripts
- TypeScript config (`tsconfig.json`)
- Astro config (`astro.config.mjs`) with Tailwind plugin

### Out of Scope
- View Transitions (single-page landing, not needed)
- Any page content or components beyond base layout
- GSAP animations (only the framework setup)
- Admin panel setup (separate change)
- Image optimization pipeline (use placeholder assets)
- Testing framework (no test runner for landing page)

## Capabilities

### New Capabilities
- `astro-core`: Astro project structure, config, TypeScript, and base layout
- `tailwind-styling`: Tailwind CSS 4 integration with Vite plugin and design tokens
- `gsap-animation`: GSAP framework setup with self-contained ESM files and plugin registration
- `project-structure`: Directory layout, naming conventions, and module organization

### Modified Capabilities
None — this is a greenfield project.

## Approach

1. Initialize Astro project with `npm create astro@latest`
2. Install Tailwind CSS 4 via `@tailwindcss/vite` plugin in `astro.config.mjs`
3. Copy GSAP ESM distribution files to `src/lib/gsap/`
4. Create barrel file `src/lib/gsap.ts` that re-exports and registers plugins
5. Set up Google Fonts CDN in base layout with `<link rel="preconnect">`
6. Create `src/layouts/BaseLayout.astro` with meta tags and font imports
7. Create minimal `src/pages/index.astro` that renders the base layout
8. Verify build succeeds with `npm run build`

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `astro.config.mjs` | New | Astro config with Tailwind Vite plugin |
| `src/lib/gsap/` | New | Self-contained GSAP ESM files |
| `src/lib/gsap.ts` | New | GSAP barrel file with registerPlugin |
| `src/layouts/BaseLayout.astro` | New | Base layout with fonts and meta |
| `src/pages/index.astro` | New | Entry point rendering base layout |
| `package.json` | New | Dependencies and scripts |
| `tsconfig.json` | New | TypeScript strict config |
| `src/components/` | New | Empty directory for future components |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| GSAP ESM files incompatible with Astro bundler | Low | Test build after copy; fallback to CDN if needed |
| Tailwind 4 plugin configuration differs from docs | Low | Use `@tailwindcss/vite` directly; reference Tailwind 4 migration guide |
| Google Fonts CDN adds render-blocking request | Medium | Use `<link rel="preconnect">` and `font-display: swap` |
| Project structure doesn't match team expectations | Low | Config follows Astro community conventions |

## Rollback Plan

Delete the change directory and all created files. The project returns to empty state with no prior dependencies or configuration. No data or external state is affected.

## Success Criteria

- [ ] `npm run dev` starts Astro dev server without errors
- [ ] `npm run build` produces static output in `dist/`
- [ ] Tailwind CSS classes render correctly in browser
- [ ] GSAP imports resolve from `src/lib/gsap`
- [ ] Fonts load from Google Fonts CDN
- [ ] Base layout renders with correct meta tags
