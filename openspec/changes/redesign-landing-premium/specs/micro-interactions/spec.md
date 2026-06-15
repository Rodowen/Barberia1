# Micro-Interactions Specification

## Purpose
Add sophisticated, premium micro-interactions: magnetic hover on buttons, card tilt on hover, and scroll-linked GSAP animations. Enhances perceived quality without sacrificing performance.

## Requirements

### Requirement: Magnetic Hover Effect
Buttons and interactive elements MUST exhibit a magnetic pull effect when hovered, where the element subtly follows the cursor.

#### Scenario: Magnetic button behavior
- GIVEN a button with class `magnetic-hover`
- WHEN the cursor enters the button's bounding box
- THEN the button MUST translate toward the cursor position by 10-20px
- AND the translation MUST be smooth (0.2-0.3s ease-out)
- AND the button MUST return to original position when cursor leaves

#### Scenario: Magnetic effect limit
- GIVEN a magnetic button
- WHEN the cursor is more than 50px outside the button center
- THEN the translation MUST be capped at maximum 20px
- AND the effect MUST NOT cause layout shift or overflow

### Requirement: Card Tilt Effect
Service cards and gallery items MAY exhibit a subtle 3D tilt on hover, creating depth.

#### Scenario: Tilt card behavior
- GIVEN a card with class `tilt-card`
- WHEN the cursor moves across the card surface
- THEN the card MUST rotate on X and Y axes based on cursor position
- AND rotation MUST be limited to ±5 degrees on each axis
- AND a subtle shadow shift MUST accompany the tilt
- AND the tilt MUST reset smoothly when cursor leaves (0.4s ease-out)

#### Scenario: Touch device fallback
- GIVEN a touch device (no hover capability)
- WHEN the card renders
- THEN tilt effect MUST be disabled
- AND the card MUST maintain its normal state

### Requirement: Scroll-Linked Reveals
Elements with `data-scroll-reveal` MUST animate in when they enter the viewport.

#### Scenario: Scroll reveal animation
- GIVEN an element with `data-scroll-reveal` attribute
- WHEN the element enters the viewport (top 85%)
- THEN the element MUST animate from opacity 0 and translateY(30px) to final state
- AND animation duration MUST be 0.6-0.8 seconds
- AND animation MUST use `power2.out` easing
- AND the animation MUST play only once (no repeat)

#### Scenario: Staggered reveals
- GIVEN multiple sibling elements with `data-scroll-reveal`
- WHEN the parent container enters viewport
- THEN each child MUST animate with a 0.1-0.15s stagger delay
- AND the total animation time MUST NOT exceed 1.5 seconds

### Requirement: Reduced Motion Support
All micro-interactions MUST respect `prefers-reduced-motion`.

#### Scenario: Reduced motion preference
- GIVEN `prefers-reduced-motion: reduce`
- WHEN any micro-interaction would trigger
- THEN all animations MUST be disabled
- AND elements MUST be immediately visible in their final state
- AND hover effects MUST be reduced to simple color/opacity changes

### Requirement: Performance Constraints
Micro-interactions MUST use GPU-accelerated properties only.

#### Scenario: Transform-only animations
- GIVEN any micro-interaction animation
- WHEN the animation runs
- THEN it MUST only animate `transform` and `opacity` properties
- AND it MUST NOT animate `width`, `height`, `top`, `left`, `margin`, or `padding`
- AND it MUST use `will-change: transform` on animated elements

## Technical Constraints
- MUST use GSAP for all JavaScript-driven animations (magnetic, tilt, scroll reveals)
- MUST use CSS transitions for simple hover states (color, opacity)
- Magnetic effect MUST calculate cursor position relative to element center using `getBoundingClientRect()`
- Tilt effect MUST use `requestAnimationFrame` for smooth performance
- Scroll reveals MUST use GSAP ScrollTrigger with `toggleActions: "play none none none"`
- All animated elements MUST have `will-change: transform` applied via CSS
- MUST NOT use `setInterval` or `setTimeout` for animation loops

## Dependencies
- GSAP + ScrollTrigger (already installed)
- parallax-hero (scroll-linked reveals may coordinate with hero parallax)
- premium-typography (text reveals use typography system)
- No new dependencies