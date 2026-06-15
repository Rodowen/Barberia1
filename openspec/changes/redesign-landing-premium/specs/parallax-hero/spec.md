# Parallax Hero Specification

## Purpose
Transform the hero section into a cinematic, depth-rich experience with parallax scrolling background, animated clip-path text reveal, and subtle grain texture overlay. Builds on existing hero markup and GSAP.

## Requirements

### Requirement: Parallax Background
The hero section MUST display a background image or gradient that scrolls at a slower rate than the foreground content, creating depth.

#### Scenario: Desktop parallax effect
- GIVEN a viewport width ≥ 769px
- WHEN the user scrolls the hero section
- THEN the background MUST translate vertically at 30-50% of scroll speed
- AND foreground text MUST remain fixed relative to viewport until hero exits

#### Scenario: Mobile parallax disabled
- GIVEN a viewport width ≤ 768px
- WHEN the page renders on mobile
- THEN parallax effect MUST be disabled (background fixed)
- AND performance MUST not degrade due to scroll listeners

### Requirement: Clip-Path Text Reveal
The main heading MUST animate in using a clip-path polygon that reveals text from left to right.

#### Scenario: Heading reveal animation
- GIVEN the page loads with `prefers-reduced-motion: no-preference`
- WHEN the hero section enters viewport
- THEN the h1 MUST animate from `clip-path: inset(0 100% 0 0)` to `clip-path: inset(0 0% 0 0)`
- AND animation duration MUST be 0.8-1.2 seconds
- AND animation MUST use `power3.out` easing

#### Scenario: Reduced motion fallback
- GIVEN `prefers-reduced-motion: reduce`
- WHEN the page loads
- THEN the heading MUST be immediately visible without clip-path animation
- AND opacity MUST be 1

### Requirement: Grain Texture Overlay
The hero section MUST display a subtle noise/grain texture overlay to add tactile quality.

#### Scenario: Grain overlay rendering
- GIVEN the hero section is visible
- WHEN rendered
- THEN a grain texture overlay MUST be positioned absolute covering the hero
- AND opacity MUST be between 0.03 and 0.08
- AND pointer-events MUST be none
- AND mix-blend-mode SHOULD be overlay or soft-light

### Requirement: Hero Content Hierarchy
The hero MUST maintain existing content structure: subtitle, heading, description, CTA buttons.

#### Scenario: Content preservation
- GIVEN the current hero content (subtitle, h1, paragraph, two buttons)
- WHEN the redesign is applied
- THEN all content MUST remain present and accessible
- AND z-index layering MUST ensure text readability over background and grain

## Technical Constraints
- Parallax MUST use GSAP ScrollTrigger with `scrub: true` for smooth performance
- clip-path animation MUST be CSS-driven with GSAP as trigger (not JS-manipulated clip-path values)
- Grain texture MUST be a CSS background-image (SVG noise or base64 PNG) to avoid extra network requests
- MUST lazy-load hero background image if used (loading="lazy" or IntersectionObserver)
- MUST work with existing `data-hero-animate` attribute pattern

## Dependencies
- premium-typography (heading styles applied to hero h1)
- GSAP + ScrollTrigger (already installed)
- No new dependencies