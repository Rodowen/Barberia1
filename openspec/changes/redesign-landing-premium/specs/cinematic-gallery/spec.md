# Cinematic Gallery Specification

## Purpose
Transform the gallery from uniform square grid to a cinematic, magazine-style layout with mixed aspect ratios, gradient overlays, and blend-mode effects. Uses existing images without new assets.

## Requirements

### Requirement: Mixed Aspect Ratios
The gallery MUST display images in varied aspect ratios (16:9, 21:9, and square) to create visual interest.

#### Scenario: Aspect ratio distribution
- GIVEN the gallery section with 6 images
- WHEN rendered on desktop (≥1024px)
- THEN at least 2 images MUST use 21:9 aspect ratio
- AND at least 2 images MUST use 16:9 aspect ratio
- AND remaining images MAY use square (1:1) or 4:3

#### Scenario: Mobile aspect ratio
- GIVEN a viewport width ≤ 640px
- WHEN the gallery renders
- THEN all images MUST collapse to 16:9 or square for vertical scrolling
- AND no image MUST be smaller than 300px width

### Requirement: Gradient Overlays
Each gallery image MUST have a gradient overlay that enhances depth and provides text readability potential.

#### Scenario: Bottom gradient overlay
- GIVEN a gallery item with class `gallery-cinematic`
- WHEN rendered
- THEN a linear gradient from transparent to rgba(10,10,10,0.7) MUST overlay the image
- AND gradient MUST cover bottom 40-60% of the image
- AND gradient MUST be pointer-events: none

#### Scenario: Hover overlay intensity
- GIVEN a gallery item with hover state
- WHEN user hovers (or focuses) on the item
- THEN overlay opacity MUST increase to 0.8-0.9
- AND a subtle gold (#B8963E) tint MAY be added at 10-20% opacity

### Requirement: Blend Mode Treatments
Select gallery images MAY use CSS mix-blend-mode for artistic effect.

#### Scenario: Luminosity blend mode
- GIVEN a gallery item with class `blend-luminosity`
- WHEN rendered
- THEN the image MUST have `mix-blend-mode: luminosity`
- AND a pseudo-element with gold tint MUST be placed behind the image
- AND the effect MUST be subtle (not overwhelming)

### Requirement: Gallery Grid Layout
The gallery MUST use CSS Grid with varying column spans for cinematic layout.

#### Scenario: Desktop grid layout
- GIVEN viewport width ≥ 1024px
- WHEN gallery renders
- THEN the grid MUST have 12 columns
- AND 21:9 images MUST span 8-12 columns
- AND 16:9 images MUST span 6-8 columns
- AND square images MUST span 4-6 columns
- AND gap MUST be 1rem-1.5rem

#### Scenario: Mobile grid layout
- GIVEN viewport width ≤ 640px
- WHEN gallery renders
- THEN the grid MUST collapse to 1 column
- AND all images MUST be full-width with 16:9 aspect ratio

### Requirement: Image Performance
Gallery images MUST maintain performance with lazy loading and proper sizing.

#### Scenario: Lazy loading
- GIVEN any gallery image
- WHEN below the fold
- THEN the image MUST have `loading="lazy"`
- AND width and height attributes MUST be set to prevent layout shift

## Technical Constraints
- MUST use CSS `aspect-ratio` property (not padding-top hack)
- Gradient overlays MUST be CSS pseudo-elements (::after) to preserve img semantics
- mix-blend-mode MUST have fallback for browsers without support (opacity: 1)
- MUST NOT change image src or introduce new images
- Grid MUST use CSS Grid, not Flexbox, for precise column control

## Dependencies
- premium-typography (any text overlays use typography system)
- section-transitions (gallery may sit between dividers)
- micro-interactions (hover effects may use micro-interaction handlers)