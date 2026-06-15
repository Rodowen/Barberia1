# Premium Typography Specification

## Purpose
Establish a dramatic, luxury-grade type system using clamp() for fluid scaling, strategic letter-spacing, and Playfair Display italic accents. Extends existing Tailwind 4 theme with new typography utilities.

## Requirements

### Requirement: Fluid Type Scale
The system MUST implement a clamp()-based type scale for headings and body text that scales smoothly between mobile (320px) and desktop (1440px) viewports.

#### Scenario: Heading scales fluidly
- GIVEN a viewport width between 320px and 1440px
- WHEN the page renders any heading (h1-h6)
- THEN the heading font size MUST be computed via clamp() with a minimum, preferred, and maximum value
- AND the heading MUST NOT cause horizontal overflow at any viewport width

#### Scenario: Mobile readability
- GIVEN a viewport width of 320px
- WHEN a user reads the largest heading (h1)
- THEN the heading MUST be at least 2rem (32px) and at most 3.5rem (56px)
- AND line height MUST be between 1.1 and 1.2

### Requirement: Letter-Spacing Variations
The system SHALL apply distinct letter-spacing values to heading levels to create visual hierarchy.

#### Scenario: Display heading spacing
- GIVEN a heading with class `tracking-display`
- WHEN rendered
- THEN letter-spacing MUST be -0.02em (tight) for h1
- AND letter-spacing MUST be -0.01em for h2
- AND letter-spacing MUST be 0em for h3 and below

### Requirement: Playfair Display Italic Accents
The system SHALL use Playfair Display italic for accent text within headings and pull quotes.

#### Scenario: Gold italic accent
- GIVEN a span with class `text-gold italic font-display`
- WHEN rendered inside a heading
- THEN the text MUST be italic variant of Playfair Display
- AND color MUST be #B8963E (gold)
- AND font weight MUST be 400 or 500

### Requirement: Body Text Readability
The system MUST maintain body text at 1rem-1.125rem with line-height 1.6-1.7 for optimal readability.

#### Scenario: Body text rendering
- GIVEN any paragraph or body text element
- WHEN rendered
- THEN font family MUST be DM Sans
- AND font size MUST be between 1rem and 1.125rem
- AND line height MUST be between 1.6 and 1.7
- AND color MUST be #F5F0E8 (text) or #8A8580 (text-secondary)

## Technical Constraints
- All type utilities MUST be defined in `global.css` using Tailwind 4 `@theme` or `@utility`
- clamp() values MUST use viewport width units (vw) with rem fallbacks
- MUST NOT introduce new font families; use existing Playfair Display + DM Sans
- MUST respect `prefers-reduced-motion` by disabling any text animation (letter-spacing transitions)

## Dependencies
- None (standalone typography system)