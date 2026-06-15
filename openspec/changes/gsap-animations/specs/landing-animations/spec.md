# Landing Animations Specification

## Purpose

Centralized GSAP animation orchestration for the landing page: hero entrance, scroll-triggered reveals, looping pulse, and universal reduced-motion support via `gsap.matchMedia()`.

## Requirements

### Requirement: Element Selectors via Data Attributes

The system SHALL target animated elements using `data-animate` attributes. Element `index.astro` MUST declare the following attributes:

| Attribute | Element | Section |
|-----------|---------|---------|
| `data-animate="hero-label"` | `<p>` (Barbería Premium) | Hero |
| `data-animate="hero-title"` | `<h1>` | Hero |
| `data-animate="hero-subtitle"` | `<p>` (Cortes modernos...) | Hero |
| `data-animate="hero-ctas"` | `<div class="flex flex-wrap gap-4">` | Hero |
| `data-animate="service-card"` | Each service `<div>` in grid | Services |
| `data-animate="gallery-item"` | Each gallery `<div>` in grid | Gallery |
| `data-animate="whatsapp-pulse"` | WhatsApp floating `<a>` | Fixed |

#### Scenario: Data attributes present on page load

- GIVEN `index.astro` renders with all `data-animate` attributes
- WHEN the browser parses the DOM
- THEN every target element has its corresponding `data-animate` value
- AND no element relies on CSS classes for animation targeting

### Requirement: Hero Entrance Animation

The system SHALL animate hero elements in a fade-up entrance on page load.

Animation parameters: `opacity: 0 → 1`, `y: 50 → 0`, `duration: 0.8s`, `ease: "power3.out"`, `stagger: 0.15s`. Elements animate in order: label → title → subtitle → CTAs.

#### Scenario: Hero animates on page load

- GIVEN the landing page loads in the browser
- WHEN the DOM is ready
- THEN hero elements fade up from `opacity: 0, y: 50` to `opacity: 1, y: 0`
- AND each element starts 0.15s after the previous one
- AND the full sequence completes within ~1.25s

#### Scenario: Hero elements visible without JS

- GIVEN JavaScript is disabled or尚未 loaded
- WHEN the page renders
- THEN hero elements are visible (no `opacity: 0` set via CSS that would hide them permanently)

### Requirement: Services Scroll Reveal

The system SHALL reveal service cards with a staggered fade-up when they enter the viewport.

Animation parameters: `opacity: 0 → 1`, `y: 30 → 0`, `duration: 0.6s`, `ease: "power2.out"`, `stagger: 0.1s`. ScrollTrigger: `trigger: "#services .grid"`, `start: "top 85%"`, `toggleActions: "play none none none"`.

#### Scenario: Service cards reveal on scroll

- GIVEN the user scrolls to the services section
- WHEN the grid top reaches 85% of the viewport
- THEN service cards fade up with 0.1s stagger between each
- AND the animation fires only once per page load

#### Scenario: Services not animated before scroll

- GIVEN the page loads but user has not scrolled to services
- WHEN inspecting service cards
- THEN cards remain at `opacity: 0` until ScrollTrigger fires

### Requirement: Gallery Fade-In

The system SHALL fade in gallery items with a scale transition when scrolled into view.

Animation parameters: `opacity: 0 → 1`, `scale: 0.95 → 1`, `duration: 0.5s`, `ease: "power2.out"`. ScrollTrigger per item: `start: "top 85%"`, `toggleActions: "play none none none"`.

#### Scenario: Gallery items fade in on scroll

- GIVEN the user scrolls to the gallery section
- WHEN a gallery item enters the viewport at 85%
- THEN it fades in and scales from 0.95 to 1.0
- AND items animate independently per ScrollTrigger instance

### Requirement: WhatsApp Pulse Loop

The system SHALL animate the WhatsApp button with a continuous subtle scale pulse.

Animation parameters: `scale: 1 → 1.05 → 1`, `duration: 2s`, `repeat: -1`, `yoyo: true`, `ease: "sine.inOut"`.

#### Scenario: WhatsApp button pulses continuously

- GIVEN the page is loaded
- WHEN observing the WhatsApp floating button
- THEN it pulses between scale 1 and 1.05 on a 2s loop
- AND the animation never stops until the page unloads

### Requirement: Reduced Motion Support

The system SHALL wrap ALL animations in `gsap.matchMedia()`. When `prefers-reduced-motion: reduce` matches, the system SHALL set all elements to their final state immediately (opacity 1, y 0, scale 1) with `duration: 0`.

#### Scenario: Reduced motion disables all animations

- GIVEN the user's OS has `prefers-reduced-motion: reduce` enabled
- WHEN the page loads
- THEN all animated elements appear in their final state immediately
- AND no ScrollTrigger instances are created
- AND the WhatsApp pulse does not run

#### Scenario: Reduced motion can be toggled live

- GIVEN the page is loaded with animations running
- WHEN the user toggles `prefers-reduced-motion` in OS settings
- THEN GSAP matchMedia context re-evaluates and kills active tweens

### Requirement: Centralized Animation Module

The system SHALL export `initAnimations()` and `killAnimations()` from `src/lib/animations.ts`. `initAnimations()` MUST be called from a `<script>` tag in `index.astro`. `killAnimations()` MUST kill all GSAP tweens and ScrollTrigger instances for cleanup.

#### Scenario: Module initializes on page load

- GIVEN `index.astro` loads
- WHEN the `<script>` tag executes
- THEN `initAnimations()` is called and all animation groups are registered

#### Scenario: Cleanup kills all animations

- GIVEN animations are running
- WHEN `killAnimations()` is called
- THEN all GSAP tweens are killed
- AND all ScrollTrigger instances are reverted and killed
