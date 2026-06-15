# Design: GSAP Animations for Landing Page

## Technical Approach

Single animation module (`src/lib/animations.ts`) exports `initAnimations()` and `killAnimations()`. Called from a `<script>` tag in `index.astro`. All animation groups wrapped in one `gsap.matchMedia()` context for reduced-motion. Element targeting via `data-animate` attributes added to HTML. No component extraction — keeps the monolithic Astro pattern.

## Architecture Decisions

### Decision: Single module vs. per-section files

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Single `animations.ts` | Simple, all logic in one place; grows if sections multiply | **Chosen** — 5 animation groups don't justify splitting |
| Per-section files (`hero.ts`, `services.ts`, etc.) | Better separation; more imports, more boilerplate | Rejected — overkill for 5 small animation groups |

### Decision: matchMedia wrapper vs. CSS media query guards

| Option | Tradeoff | Decision |
|--------|----------|----------|
| `gsap.matchMedia()` | JS-native, kills tweens + ScrollTriggers cleanly, handles live toggle | **Chosen** — spec requires it |
| CSS `@media (prefers-reduced-motion)` + JS check | Two-layer defense; more code, harder to manage ScrollTrigger cleanup | Rejected — redundant with matchMedia |

### Decision: data-attributes vs. class-based selectors

| Option | Tradeoff | Decision |
|--------|----------|----------|
| `data-animate="hero-title"` | Semantic, no CSS coupling, clean `querySelectorAll` | **Chosen** — spec requires it |
| `.animate-hero-title` class | Tightly coupled to Tailwind, class name drift risk | Rejected — violates separation |

### Decision: will-change management

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Set `will-change` via GSAP `onStart`, remove onComplete | Optimal GPU usage; extra code per animation | **Chosen** for hero (one-shot); skipped for scroll reveals (brief duration) |
| CSS `will-change: transform` on all animated elements | Simple; wastes GPU memory on offscreen elements | Rejected — defeats purpose on long pages |

## Data Flow

```
index.astro <script>
    │
    ▼
initAnimations()
    │
    ├── gsap.matchMedia()
    │   ├── reduced context → set final states (duration: 0)
    │   └── normal context → register all animation groups
    │       ├── heroTimeline()        ← load trigger
    │       ├── servicesReveal()      ← ScrollTrigger
    │       ├── galleryFadeIn()       ← ScrollTrigger (per item)
    │       └── whatsappPulse()       ← infinite loop
    │
    ▼
killAnimations() ← cleanup (optional, for SPA nav)
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `src/lib/animations.ts` | Create | Central animation module with `initAnimations()` and `killAnimations()` |
| `src/pages/index.astro` | Modify | Add `data-animate` attributes to 7 element groups + `<script>` tag import |

No changes to `src/lib/gsap.ts` — barrel file is already correct.

## Element Targeting Map

| `data-animate` value | HTML element | Animation group |
|----------------------|-------------|-----------------|
| `hero-label` | `<p class="text-gold ...">` (line 11) | Hero entrance |
| `hero-title` | `<h1>` (line 14) | Hero entrance |
| `hero-subtitle` | `<p class="text-lg ...">` (line 17) | Hero entrance |
| `hero-ctas` | `<div class="flex flex-wrap ...">` (line 21) | Hero entrance |
| `service-card` | Each `<div>` in services grid (lines 50-83) | Services scroll |
| `gallery-item` | Each `<div>` in gallery grid (lines 99-107) | Gallery fade-in |
| `whatsapp-pulse` | WhatsApp floating `<a>` (line 213) | WhatsApp pulse |

## Animation Parameters

| Group | Properties | Duration | Ease | Trigger | Stagger |
|-------|-----------|----------|------|---------|---------|
| Hero | opacity, y | 0.8s | power3.out | load | 0.15s |
| Services | opacity, y | 0.6s | power2.out | ScrollTrigger: `#services .grid` top 85% | 0.1s |
| Gallery | opacity, scale | 0.5s | power2.out | ScrollTrigger: per item top 85% | none |
| WhatsApp | scale | 2s | sine.inOut | infinite (repeat: -1, yoyo) | none |

## Interfaces / Contracts

```typescript
// src/lib/animations.ts
export function initAnimations(): void;
export function killAnimations(): void;

// Internal — called inside matchMedia normal context
function heroTimeline(): gsap.core.Timeline;
function servicesReveal(): ScrollTrigger[];
function galleryFadeIn(): ScrollTrigger[];
function whatsappPulse(): gsap.core.Tween;
```

## ScrollTrigger Configuration

```typescript
// Services
ScrollTrigger.create({
  trigger: "#services .grid",
  start: "top 85%",
  toggleActions: "play none none none",
  // no onEnterback — fires once
});

// Gallery — one per item
ScrollTrigger.create({
  trigger: galleryItem, // individual element
  start: "top 85%",
  toggleActions: "play none none none",
});
```

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Manual | Hero entrance on load | Open DevTools, observe stagger |
| Manual | Scroll reveals | Scroll to services/gallery, verify one-shot fire |
| Manual | WhatsApp pulse | Observe continuous scale loop |
| Manual | Reduced motion | DevTools → Rendering → prefers-reduced-motion: reduce; verify all elements visible, no tweens |
| Build | `npm run build` succeeds | Run build command, verify no errors |

No test runner configured — all verification is manual + build check.

## Migration / Rollout

No migration required. Purely additive — new file + HTML attribute additions. If animations cause issues, delete `animations.ts` and remove attributes from `index.astro` to revert.

## Open Questions

None — spec is complete, all parameters defined, codebase patterns clear.
