# Proposal: GSAP Animations for Landing Page

## Intent

The landing page is fully static — no entrance animations, no scroll reveals, no visual dynamism. For a barbershop brand selling "premium experience," the page feels flat. GSAP is already installed (`src/lib/gsap/`) with ScrollTrigger registered but unused. This change wires up 5 animation groups to add polish without bloat, respecting `prefers-reduced-motion`.

## Scope

### In Scope
1. **Hero entrance** — fade-up + stagger on label, title, subtitle, CTAs (on page load)
2. **Services scroll reveal** — stagger per card (scroll-triggered)
3. **Gallery fade-in** — progressive fade-in on scroll (scroll-triggered)
4. **WhatsApp pulse** — subtle infinite breathing animation (loop)
5. **`prefers-reduced-motion`** — disable/kill all animations via `gsap.matchMedia()`
6. **Centralized animation module** — `src/lib/animations.ts` called from `<script>` tag in `index.astro`

### Out of Scope
- Image lazy-loading / performance optimization (separate change)
- Animation of Location, Offers, or Hours sections
- Page transition animations
- Mobile gesture-based animations
- Admin panel animations

## Capabilities

### New Capabilities
- `landing-animations`: Centralized GSAP animation orchestration for the landing page — hero entrance, scroll reveals, looping pulse, and reduced-motion support

### Modified Capabilities
None — no existing specs to modify (first animation pass).

## Approach

- Create `src/lib/animations.ts` exporting `initAnimations()` and `killAnimations()`
- Use `gsap.matchMedia()` to register a reduced-motion context that sets `duration: 0` or skips animation entirely
- Call `initAnimations()` from a `<script>` tag in `index.astro`
- Target elements via data attributes (`data-animate="hero-title"`, etc.) for clean selectors
- ScrollTrigger for services/gallery; timeline for hero; `gsap.to()` loop for WhatsApp pulse
- All animations use CSS-friendly transforms (opacity, y, scale) — no layout-triggering properties

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/lib/animations.ts` | New | Central animation module |
| `src/pages/index.astro` | Modified | Add data-attributes + script tag import |
| `src/lib/gsap.ts` | None | Already configured, no changes needed |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| CLS from animated elements | Low | Use opacity + transform only, set `will-change` on animated elements |
| GSAP bundle size impact | Low | Already installed; ScrollTrigger adds ~4KB gzipped |
| Reduced-motion not respected | Medium | Test with `prefers-reduced-motion: reduce` in DevTools; kill all tweens in reduced-motion context |
| Animation jank on low-end mobile | Low | Keep durations short (<1s), avoid animating many elements simultaneously |

## Rollback Plan

- Delete `src/lib/animations.ts`
- Remove `<script>` tag and `data-animate` attributes from `index.astro`
- No other files affected. Page reverts to fully static state.

## Dependencies

- GSAP + ScrollTrigger already installed in `src/lib/gsap/`
- Astro `<script>` tag for client-side execution

## Success Criteria

- [ ] Hero elements animate in on page load with stagger
- [ ] Service cards reveal on scroll with stagger
- [ ] Gallery items fade in progressively on scroll
- [ ] WhatsApp button pulses continuously
- [ ] All animations disabled when `prefers-reduced-motion: reduce`
- [ ] No CLS or layout shift from animations
- [ ] Build succeeds (`npm run build`)
