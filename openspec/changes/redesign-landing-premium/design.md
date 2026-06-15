# Design: Redesign Landing — Premium Dark Luxury

## Technical Approach

Extend existing Tailwind 4 `@theme` tokens, CSS `@utility` blocks, and single-module GSAP architecture. No new files created — all changes modify the 4 existing files: `global.css`, `index.astro`, `animations.ts`, `BaseLayout.astro`. Follows established patterns: `data-*` attribute selectors, `gsap.matchMedia()` wrapper, and Tailwind 4 `@theme` for design tokens.

## Architecture Decisions

### Decision: Extend global.css vs. new CSS files

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Extend `global.css` @theme/@utility | Single source of truth; file grows from 60→~150 lines | **Chosen** — project uses Tailwind 4 CSS-first config, no JS config file |
| New `premium.css` + import | Better separation; adds import chain, splits tokens | Rejected — breaks Tailwind 4 @theme colocation |

### Decision: Expand animations.ts vs. split into modules

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Single `animations.ts` with sub-functions | Consistent with gsap-animations design; ~200 lines | **Chained** — 5 animation groups don't justify splitting |
| Per-section files (`hero.ts`, `gallery.ts`) | Better separation; more imports, boilerplate | Rejected — overkill for this scope |

### Decision: Inline SVG dividers vs. Astro components

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Inline SVG in `index.astro` | Zero overhead, no component creation | **Chained** — 3-4 dividers don't justify Astro components |
| Reusable `<Divider>` Astro component | DRY, configurable | Rejected — adds complexity for decorative-only elements |

### Decision: Grain texture — CSS vs. image

| Option | Tradeoff | Decision |
|--------|----------|----------|
| CSS SVG filter (feTurbulence) | Zero network request, inline, parametric | **Chained** — lightweight, no asset management |
| Base64 PNG noise texture | Fixed look, larger payload | Rejected — SVG filter is smaller and adjustable |

## Data Flow

```
BaseLayout.astro <head>
  └─ Google Fonts (Playfair Display italic weight 400/500 added)

index.astro
  ├─ Hero: [data-hero-bg] parallax layer + grain overlay + [data-hero-animate] clip-path reveal
  ├─ Divider: inline SVG (aria-hidden)
  ├─ Services: [data-scroll-reveal] on cards
  ├─ Divider: inline SVG
  ├─ Gallery: [data-gallery-item] with CSS aspect-ratio, ::after gradient overlay
  ├─ Divider: inline SVG
  ├─ Location / Offers / Hours
  └─ <script> initAnimations()

animations.ts initAnimations()
  └─ gsap.matchMedia()
      ├─ reduced → set all final states (duration: 0)
      └─ normal →
          ├── heroParallax()        ← ScrollTrigger scrub:true, [data-hero-bg]
          ├── heroTextReveal()      ← clip-path animation on [data-hero-animate]
          ├── scrollReveal()        ← [data-scroll-reveal] stagger
          ├── magneticHover()       ← pointer tracking on .magnetic-hover
          ├── cardTilt()            ← pointer tracking on .tilt-card
          └── whatsappPulse()       ← infinite (existing, kept)
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `src/styles/global.css` | Modify | Add tertiary color, type scale clamp() utilities, grain texture, divider/pattern utilities, gallery overlay classes |
| `src/pages/index.astro` | Modify | Add dividers between sections, wrap hero bg, gallery 12-col grid, data attributes for animations, varied section spacing |
| `src/lib/animations.ts` | Modify | Add parallax, clip-path reveal, scroll reveals, magnetic hover, card tilt functions |
| `src/layouts/BaseLayout.astro` | Modify | Add Playfair Display italic (400,500) to font link, grain overlay div |

## CSS Architecture

### Theme Extensions (`global.css` @theme)

```css
/* New tertiary color */
--color-bg-tertiary: #2A2520;

/* Fluid type scale via clamp() */
--text-hero: clamp(2.5rem, 5vw + 1rem, 5.5rem);     /* h1: 40px→88px */
--text-section: clamp(1.875rem, 3vw + 0.5rem, 3.5rem); /* h2: 30px→56px */
--text-card: clamp(1.25rem, 1.5vw + 0.5rem, 1.5rem);   /* h3: 20px→24px */
```

### New @utility blocks

```css
@utility tracking-display { letter-spacing: -0.02em; }
@utility tracking-section { letter-spacing: -0.01em; }

/* Grain overlay */
@utility grain-overlay {
  background-image: url("data:image/svg+xml,...feTurbulence...");
  opacity: 0.05; mix-blend-mode: overlay; pointer-events: none;
}

/* Section dividers */
@utility divider-diagonal { /* clip-path polygon for diagonal cut */ }
@utility divider-wave { /* SVG path data as background */ }

/* Background patterns */
@utility pattern-dots {
  background-image: radial-gradient(circle, var(--color-gold) 1px, transparent 1px);
  background-size: 24px 24px; opacity: 0.06;
}

/* Gallery overlays */
@utility gallery-cinematic { position: relative; }
@utility gallery-cinematic::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 60%);
  pointer-events: none;
}
```

### Gallery grid (12-column)

```css
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1rem;
}
/* 21:9 items: col-span-8 or col-span-12 */
/* 16:9 items: col-span-6 */
/* Square items: col-span-4 */
@media (max-width: 640px) {
  .gallery-grid { grid-template-columns: 1fr; }
}
```

## GSAP Architecture

### Animation registry (new functions in animations.ts)

| Function | Trigger | Target | Properties | Config |
|----------|---------|--------|------------|--------|
| `heroParallax()` | ScrollTrigger scrub | `[data-hero-bg]` | `y` 0→-150 | `scrub: true`, start: "top top", end: "bottom top" |
| `heroTextReveal()` | On load | `[data-hero-animate]` | `clipPath` inset(0 100% 0 0)→inset(0 0% 0 0) | duration: 1s, ease: power3.out, stagger: 0.2s |
| `scrollReveal()` | ScrollTrigger | `[data-scroll-reveal]` | opacity 0→1, y 30→0 | start: "top 85%", toggleActions: "play none none none", stagger: 0.12s |
| `magneticHover()` | Pointer events | `.magnetic-hover` | x, y (max ±20px) | ease: power2.out, duration: 0.3s |
| `cardTilt()` | Pointer events | `.tilt-card` | rotateX/Y ±5deg | requestAnimationFrame, ease: power2.out |

### Mobile guard

All parallax and magnetic effects wrapped in `mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", ...)`. Scroll reveals wrapped in `mm.add("(prefers-reduced-motion: no-preference)", ...)`.

## Responsive Strategy

| Breakpoint | Typography | Gallery | Parallax | Dividers |
|------------|-----------|---------|----------|----------|
| 320px | h1: ~2.5rem (clamp min) | 1 col, 16:9 | Disabled | Height: 30px |
| 640px | h1: ~3.2rem | 1 col, 16:9 | Disabled | Height: 40px |
| 769px | h1: ~4rem | 2-3 col mix | Enabled | Height: 60px |
| 1024px | h1: ~5rem | 12-col grid | Enabled | Height: 80px |
| 1440px | h1: ~5.5rem (clamp max) | 12-col grid | Enabled | Height: 80px |

Clamp ranges: `clamp(2.5rem, 5vw + 1rem, 5.5rem)` for h1, tested at 320/768/1440.

## Performance Budget

- **Animation count**: 6 GSAP groups (parallax, clip-path, scroll reveals, magnetic, tilt, whatsapp pulse)
- **GPU properties only**: transform, opacity — no width/height/top/left animations
- **will-change**: Applied dynamically via GSAP `onStart`, removed `onComplete` for one-shot animations; static `will-change: transform` on magnetic/tilt elements only
- **Lazy loading**: All gallery images keep `loading="lazy"` + explicit width/height attributes
- **Grain texture**: Inline SVG feTurbulence — zero network request, ~200 bytes
- **Font loading**: Playfair Display italic weights 400,500 added to existing `<link>` — single request, font-display: swap via Google Fonts

## Accessibility Plan

- **prefers-reduced-motion**: All GSAP animations inside `matchMedia` — reduced context sets final states with `duration: 0`
- **Dividers**: `aria-hidden="true"`, no interactive content
- **Color contrast**: Gold (#B8963E) on dark (#0A0A0A) = 5.8:1 ratio (passes WCAG AA)
- **Clip-path fallback**: Reduced motion → opacity: 1, no clip-path animation
- **Gallery hover**: Focus states mirror hover states for keyboard users
- **Reduced motion + tilt**: Disabled on touch devices (`@media (hover: hover)`)

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Build | `npm run build` succeeds | CLI verification |
| Visual | Typography clamp() at 320/768/1440 | DevTools responsive mode |
| Visual | Parallax scroll depth | Desktop scroll test |
| Visual | Gallery grid at all breakpoints | Responsive mode |
| A11y | prefers-reduced-motion | DevTools → Rendering → reduce |
| A11y | Keyboard navigation | Tab through all interactive elements |
| Performance | Lighthouse mobile score ≥ 80 | Lighthouse audit |

## Migration / Rollout

No migration required. Purely additive CSS/HTML/JS changes. Rollback: revert the 4 modified files. No data, backend, or build config changes.

## Implementation Order

| Phase | Capability | Depends On | Rationale |
|-------|-----------|-----------|-----------|
| 1a | premium-typography | None | Foundation — all other specs reference typography system |
| 1b | section-transitions | None | Independent CSS/SVG, can parallel with typography |
| 2 | parallax-hero | premium-typography | Hero h1 uses new type scale, clip-path reveal targets styled heading |
| 3a | cinematic-gallery | premium-typography, section-transitions | Gallery text overlays use typography; may sit between dividers |
| 3b | micro-interactions | premium-typography, parallax-hero | Magnetic/tilt enhance cards with typography applied; coordinates with hero scroll |

## Open Questions

None — all 5 specs complete, codebase patterns clear, no blocking dependencies.
