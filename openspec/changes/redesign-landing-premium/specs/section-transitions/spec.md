# Section Transitions Specification

## Purpose
Break visual monotony between sections using diagonal/wave SVG dividers and subtle background patterns. Enhances visual rhythm without adding new image assets.

## Requirements

### Requirement: SVG Divider Elements
The system MUST provide reusable SVG divider components that can be placed between any two sections.

#### Scenario: Diagonal divider rendering
- GIVEN a section pair (e.g., hero → services)
- WHEN a divider is placed between them
- THEN the divider MUST be an inline SVG with viewBox preserving aspect ratio
- AND width MUST be 100% with height auto
- AND the SVG MUST use currentColor or theme colors (#0A0A0A, #1A1816, #2A2520)

#### Scenario: Wave divider variant
- GIVEN a divider with class `divider-wave`
- WHEN rendered
- THEN the SVG path MUST create a smooth wave曲线 (bezier curves)
- AND height MUST be between 40px and 80px depending on viewport

### Requirement: Background Patterns
Sections MAY include subtle background patterns to add texture without overwhelming content.

#### Scenario: Dot grid pattern
- GIVEN a section with class `pattern-dots`
- WHEN rendered
- THEN a repeating dot grid MUST be applied via CSS background-image
- AND dot color MUST be #B8963E with opacity 0.05-0.1
- AND pattern MUST NOT interfere with text readability

#### Scenario: Subtle gradient overlay
- GIVEN a section with class `gradient-overlay`
- WHEN rendered
- THEN a linear gradient from transparent to bg-secondary/30 MUST be applied
- AND gradient direction MUST be vertical (bottom to top or top to bottom)

### Requirement: Divider Accessibility
All dividers MUST be decorative and not affect screen reader navigation.

#### Scenario: ARIA handling
- GIVEN any divider element
- WHEN rendered in DOM
- THEN the divider MUST have `aria-hidden="true"`
- AND the divider MUST NOT contain interactive elements
- AND the divider MUST NOT have alt text

### Requirement: Responsive Divider Height
Divider heights MUST scale appropriately across viewports.

#### Scenario: Mobile divider sizing
- GIVEN a viewport width ≤ 640px
- WHEN a divider renders
- THEN its height MUST be reduced by 30-50% compared to desktop
- AND the SVG MUST scale proportionally without distortion

## Technical Constraints
- Dividers MUST be pure SVG (inline or CSS background) — no external image files
- SVG paths MUST use simple shapes (bezier curves, lines) for small file size
- Dividers MUST be placed OUTSIDE section padding (negative margin or absolute positioning)
- MUST NOT introduce layout shift; dividers MUST have fixed height or aspect-ratio
- Background patterns MUST use CSS only (no JavaScript-generated patterns)

## Dependencies
- None (pure CSS/SVG solution)