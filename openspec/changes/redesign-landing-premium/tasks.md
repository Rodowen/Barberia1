# Tasks: Redesign Landing — Premium Dark Luxury

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | 650–800 |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | PR 1 → PR 2 → PR 3 (stacked-to-main) |
| Delivery strategy | force-chained |
| Chain strategy | stacked-to-main |

Decision needed before apply: No
Chained PRs recommended: Yes
Chain strategy: stacked-to-main
400-line budget risk: High

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| 1 | Typography + Section Transitions foundation | PR 1 → main | CSS tokens, dividers, font link, heading classes |
| 2 | Parallax Hero cinematic experience | PR 2 → PR 1 branch | GSAP parallax, clip-path reveal, grain overlay |
| 3 | Gallery + Micro-interactions polish | PR 3 → PR 2 branch | Grid layout, magnetic hover, tilt, scroll reveals |

---

## PR 1: Foundation — Typography + Section Transitions

### Phase 1a: premium-typography

- [x] 1.1 Add `--color-bg-tertiary: #2A2520` to `@theme` block in `src/styles/global.css`
- [x] 1.2 Add fluid type scale to `@theme`: `--text-hero`, `--text-section`, `--text-card` using `clamp()`
- [x] 1.3 Add `@utility tracking-display { letter-spacing: -0.02em; }` and `tracking-section` to `global.css`
- [x] 1.4 Add Playfair Display italic weights 400,500 to Google Fonts `<link>` in `src/layouts/BaseLayout.astro`
- [x] 1.5 Apply `text-hero tracking-display font-display` to h1 in `src/pages/index.astro`
- [x] 1.6 Apply `text-section tracking-section font-display` to all h2 headings in `index.astro`
- [x] 1.7 Apply `text-card font-display` to all h3 headings (service cards) in `index.astro`
- [x] **Verify**: `npm run build` succeeds; h1 scales from 2.5rem→5.5rem at 320px/1440px

### Phase 1b: section-transitions (parallel with 1a)

- [x] 1.8 Add `@utility divider-diagonal` with clip-path polygon to `global.css`
- [x] 1.9 Add `@utility divider-wave` with SVG background path to `global.css`
- [x] 1.10 Add `@utility pattern-dots` with radial-gradient to `global.css`
- [x] 1.11 Add `@utility grain-overlay` with feTurbulence SVG to `global.css`
- [x] 1.12 Add 4 inline SVG dividers between hero→services, services→gallery, gallery→location, location→offers in `index.astro` with `aria-hidden="true"`
- [x] 1.13 Add responsive height scaling for dividers (30px mobile → 80px desktop) via Tailwind classes
- [x] **Verify**: Dividers render at all breakpoints; `aria-hidden` present; no layout shift

---

## PR 2: Parallax Hero

### Phase 2: parallax-hero

- [x] 2.1 Wrap hero background `<div>` with `[data-hero-bg]` attribute in `index.astro`
- [x] 2.2 Add grain overlay div `<div class="grain-overlay absolute inset-0 z-[1]">` inside hero section in `index.astro`
- [x] 2.3 Add `@utility gallery-cinematic` with `::after` gradient overlay to `global.css` (prep for PR 3, needed here for completeness)
- [x] 2.4 Add `heroParallax()` function to `src/lib/animations.ts` — ScrollTrigger scrub on `[data-hero-bg]`, y 0→-150, guarded by `(min-width: 769px)`
- [x] 2.5 Add `heroTextReveal()` function to `animations.ts` — clip-path inset(0 100% 0 0)→inset(0 0% 0 0) on `[data-hero-animate]`, duration 1s, power3.out, stagger 0.2s
- [x] 2.6 Wrap parallax + clip-path in `mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)")` guard
- [x] 2.7 Add reduced-motion fallback: set final clip-path and opacity via `mm.add("(prefers-reduced-motion: reduce)")`
- [x] 2.8 Remove old hero entrance animation (opacity/y fade) replaced by clip-path reveal
- [x] **Verify**: Desktop scroll shows parallax depth; mobile has no parallax; reduced motion shows instant content; `npm run build` passes

---

## PR 3: Gallery + Micro-interactions

### Phase 3a: cinematic-gallery

- [ ] 3.1 Replace gallery grid with 12-column CSS Grid in `index.astro`: `.gallery-grid { grid-template-columns: repeat(12, 1fr); gap: 1rem; }`
- [ ] 3.2 Assign aspect-ratio and col-span classes to 6 gallery items: 2× `aspect-[21/9] col-span-8`, 2× `aspect-video col-span-6`, 2× `aspect-square col-span-4`
- [ ] 3.3 Add `gallery-cinematic` class to each gallery item for `::after` gradient overlay
- [ ] 3.4 Add mobile fallback: `@media (max-width: 640px)` → grid collapses to 1 column, all items 16:9
- [ ] 3.5 Add `will-change: transform` to gallery items for GPU compositing
- [ ] 3.6 Add hover state: overlay opacity 0.8–0.9 + subtle gold tint on `.gallery-cinematic:hover::after`
- [ ] **Verify**: Gallery shows mixed aspect ratios at 1024px+; single column at 640px-; gradient overlays visible; hover intensifies overlay

### Phase 3b: micro-interactions

- [ ] 3.7 Add `magneticHover()` function to `animations.ts` — pointer tracking on `.magnetic-hover`, x/y ±20px, power2.out 0.3s
- [ ] 3.8 Add `cardTilt()` function to `animations.ts` — rotateX/Y ±5deg on `.tilt-card` via requestAnimationFrame, reset on pointerleave
- [ ] 3.9 Add `scrollReveal()` function to `animations.ts` — `[data-scroll-reveal]` opacity 0→1, y 30→0, stagger 0.12s, ScrollTrigger top 85%
- [ ] 3.10 Add `will-change: transform` to `.magnetic-hover` and `.tilt-card` in `global.css`
- [ ] 3.11 Add `data-scroll-reveal` attributes to service cards, gallery items, location content, and offers section in `index.astro`
- [ ] 3.12 Add `magnetic-hover` class to CTA buttons (hero + WhatsApp) in `index.astro`
- [ ] 3.13 Add `tilt-card` class to service cards in `index.astro`
- [ ] 3.14 Wrap magnetic + tilt in `mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference) and (hover: hover)")` guard
- [ ] 3.15 Update `scrollReveal` gallery animation to use new `[data-scroll-reveal]` pattern (remove old `data-gallery-item` animation)
- [ ] **Verify**: Magnetic buttons follow cursor ±20px; cards tilt on hover; scroll reveals fire once at 85%; touch devices disabled; `prefers-reduced-motion` disables all

---

## Final Verification (all PRs)

- [ ] F.1 `npm run build` succeeds with zero errors
- [ ] F.2 Typography clamp() tested at 320px, 768px, 1440px via DevTools responsive mode
- [ ] F.3 Lighthouse mobile performance score ≥ 80
- [ ] F.4 Keyboard navigation: Tab through all interactive elements, focus states visible
- [ ] F.5 Gold (#B8963E) on dark (#0A0A0A) contrast ratio ≥ 4.5:1 (actual: 5.8:1)
