# Tasks: GSAP Animations for Landing Page

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | ~100–130 |
| 400-line budget risk | Low |
| Chained PRs recommended | No |
| Suggested split | Single PR |
| Delivery strategy | single-pr |
| Chain strategy | pending |

Decision needed before apply: No
Chained PRs recommended: No
Chain strategy: pending
400-line budget risk: Low

## Phase 1: Animation Module

- [ ] 1.1 Create `src/lib/animations.ts` — import `gsap` and `ScrollTrigger` from `../lib/gsap`, export `initAnimations()` and `killAnimations()` functions
- [ ] 1.2 Implement `heroTimeline()` — select `[data-animate^="hero-"]`, set initial state `opacity: 0, y: 50`, animate to `opacity: 1, y: 0` with `duration: 0.8`, `ease: "power3.out"`, `stagger: 0.15`
- [ ] 1.3 Implement `servicesReveal()` — select `.service-card`, set initial `opacity: 0, y: 30`, animate to `opacity: 1, y: 0` with `duration: 0.6`, `ease: "power2.out"`, `stagger: 0.1`, ScrollTrigger `start: "top 85%"`, `toggleActions: "play none none none"`
- [ ] 1.4 Implement `galleryFadeIn()` — select `[data-gallery-item]`, set initial `opacity: 0, scale: 0.95`, animate to `opacity: 1, scale: 1` with `duration: 0.5`, `ease: "power2.out"`, per-item ScrollTrigger `start: "top 85%"`, `toggleActions: "play none none none"`
- [ ] 1.5 Implement `whatsappPulse()` — select `[data-whatsapp-btn]`, animate `scale: 1 → 1.05` with `duration: 2`, `repeat: -1`, `yoyo: true`, `ease: "sine.inOut"`
- [ ] 1.6 Wrap all groups in `gsap.matchMedia()` — reduced-motion context sets final states with `duration: 0`, no ScrollTriggers, no pulse
- [ ] 1.7 Implement `killAnimations()` — call `gsap.killTweensOf("*")` and `ScrollTrigger.getAll().forEach(st => st.kill())`

## Phase 2: HTML Data Attributes

- [ ] 2.1 Add `data-animate="hero-label"` to `<p class="text-gold ...">` (line 11 in `index.astro`)
- [ ] 2.2 Add `data-animate="hero-title"` to `<h1>` (line 14)
- [ ] 2.3 Add `data-animate="hero-subtitle"` to `<p class="text-lg ...">` (line 17)
- [ ] 2.4 Add `data-animate="hero-ctas"` to `<div class="flex flex-wrap gap-4">` (line 21)
- [ ] 2.5 Add `data-animate="service-card"` to each of the 6 service `<div>` elements in the services grid (lines 50–82)
- [ ] 2.6 Add `data-animate="gallery-item"` to each of the 3 gallery `<div>` elements (lines 99–107)
- [ ] 2.7 Add `data-animate="whatsapp-btn"` to the WhatsApp floating `<a>` (line 213)

## Phase 3: Script Wiring

- [ ] 3.1 Add `<script>` tag at bottom of `index.astro` (before `</BaseLayout>`) that imports `initAnimations` from `../lib/animations` and calls it on `DOMContentLoaded`

## Phase 4: Verification

- [ ] 4.1 Run `npm run build` — confirm no TypeScript or build errors
- [ ] 4.2 Manual test: hero elements stagger in on page load (DevTools → disable JS to verify visibility fallback)
- [ ] 4.3 Manual test: scroll to services — cards reveal once at 85% viewport
- [ ] 4.4 Manual test: scroll to gallery — items fade in independently
- [ ] 4.5 Manual test: WhatsApp button pulses continuously
- [ ] 4.6 Manual test: DevTools → Rendering → prefers-reduced-motion: reduce — all elements visible immediately, no tweens running
