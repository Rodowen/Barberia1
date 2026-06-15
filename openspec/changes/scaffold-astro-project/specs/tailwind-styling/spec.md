# Tailwind Styling Specification

## Purpose

Define the Tailwind CSS 4 integration using the Vite plugin and CSS-first theme configuration. Establishes the design token system (colors, typography, spacing) that all UI components consume.

## Requirements

### Requirement: Tailwind 4 Vite Integration

The system SHALL use `@tailwindcss/vite` as the Tailwind integration. The `@astrojs/tailwind` integration MUST NOT be used (deprecated).

The `@tailwindcss/vite` plugin MUST be registered in `astro.config.mjs` Vite plugins array. The `tailwindcss` package MUST be installed as a devDependency.

#### Scenario: Tailwind classes compile

- GIVEN the Vite plugin is configured in `astro.config.mjs`
- WHEN an Astro component uses a Tailwind class (e.g., `class="bg-[#0A0A0A] text-[#F5F0E8]"`)
- THEN the class is compiled into CSS and applied in the browser

#### Scenario: No tailwind.config.js exists

- GIVEN Tailwind 4 uses CSS-first configuration
- WHEN the project is scaffolded
- THEN no `tailwind.config.js` or `tailwind.config.ts` file exists at project root

### Requirement: Global Stylesheet

The system SHALL define `src/styles/global.css` as the single source of Tailwind configuration.

The file MUST begin with `@import "tailwindcss";` and MUST include a `@theme` block for design token definitions. It SHOULD include a base reset and any utility classes needed beyond Tailwind defaults.

#### Scenario: Global CSS loads on all pages

- GIVEN `BaseLayout.astro` imports `src/styles/global.css`
- WHEN any page renders
- THEN Tailwind's base, components, and utilities layers are all available

#### Scenario: @theme tokens generate utilities

- GIVEN `@theme` defines custom color and font tokens
- WHEN a component uses a class like `bg-gold` or `font-display`
- THEN the corresponding CSS custom property is generated and applied

### Requirement: Color Palette Tokens

The system SHALL define the following color tokens in `@theme`:

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg` | `#0A0A0A` | Primary dark background |
| `--color-bg-secondary` | `#1A1816` | Secondary/background surfaces |
| `--color-gold` | `#B8963E` | Accent, CTAs, highlights |
| `--color-text` | `#F5F0E8` | Primary text (cream/off-white) |
| `--color-text-secondary` | `#8A8580` | Muted/secondary text |

These tokens MUST generate Tailwind utilities: `bg-bg`, `bg-bg-secondary`, `bg-gold`, `text-text`, `text-text-secondary`, and their variants.

#### Scenario: Background colors apply correctly

- GIVEN the palette tokens are defined in `@theme`
- WHEN a component uses `class="bg-bg"` or `class="bg-bg-secondary"`
- THEN the element renders with `#0A0A0A` or `#1A1816` background respectively

#### Scenario: Text colors apply correctly

- GIVEN the palette tokens are defined in `@theme`
- WHEN a component uses `class="text-text"` or `class="text-text-secondary"`
- THEN the element renders with `#F5F0E8` or `#8A8580` text color respectively

### Requirement: Typography Tokens

The system SHALL define font family tokens in `@theme`:

| Token | Font Stack | Usage |
|-------|-----------|-------|
| `--font-display` | `"Playfair Display", serif` | Headings, hero text |
| `--font-body` | `"DM Sans", sans-serif` | Body text, UI elements |

These MUST generate `font-display` and `font-body` Tailwind utilities.

#### Scenario: Display font applies to headings

- GIVEN `--font-display` is defined in `@theme`
- WHEN an `<h1>` uses `class="font-display"`
- THEN the element renders with Playfair Display

#### Scenario: Body font applies to paragraphs

- GIVEN `--font-body` is defined in `@theme`
- WHEN a `<p>` uses `class="font-body"`
- THEN the element renders with DM Sans

### Requirement: Utility Classes

The system SHOULD define reusable utility classes in `global.css` beyond Tailwind defaults. Recommended utilities:

- `.section-padding` — consistent vertical section spacing (`py-28` minimum)
- `.container-width` — centered content wrapper with max-width
- `.gold-gradient` — gold accent gradient for decorative elements

#### Scenario: Section padding utility

- GIVEN `.section-padding` is defined in `global.css`
- WHEN a section element uses `class="section-padding"`
- THEN the element has consistent vertical padding matching the design system
