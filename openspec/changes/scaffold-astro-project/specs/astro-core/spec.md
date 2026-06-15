# Astro Core Specification

## Purpose

Define the Astro project foundation: configuration, TypeScript setup, base layout, entry page, and package dependencies. This is the root scaffold all other work builds on.

## Requirements

### Requirement: Package Configuration

The system SHALL define `package.json` with `"type": "module"` and scripts for `dev`, `build`, and `preview`.

Dependencies MUST include `astro` (latest 5.x+). DevDependencies MUST include `tailwindcss`, `@tailwindcss/vite`, and `typescript`.

#### Scenario: Dev server starts

- GIVEN a fresh `npm install` has completed
- WHEN `npm run dev` is executed
- THEN the Astro dev server starts without errors
- AND the server is accessible at `http://localhost:4321`

#### Scenario: Static build succeeds

- GIVEN the project has valid Astro source files
- WHEN `npm run build` is executed
- THEN a `dist/` directory is produced with static HTML
- AND no build errors are reported

### Requirement: Astro Configuration

The system SHALL define `astro.config.mjs` with `output: 'static'` and the `@tailwindcss/vite` plugin registered in the Vite plugins array.

The config MUST import `defineConfig` from `astro/config` and `tailwindcss` from `@tailwindcss/vite`.

#### Scenario: Config loads without errors

- GIVEN `astro.config.mjs` exists at project root
- WHEN Astro reads the config during dev or build
- THEN no configuration errors are thrown
- AND the Tailwind Vite plugin is active

#### Scenario: Static output mode

- GIVEN the config specifies `output: 'static'`
- WHEN `npm run build` runs
- THEN all pages are rendered as static HTML files
- AND no server-side rendering is performed

### Requirement: TypeScript Configuration

The system SHALL define `tsconfig.json` extending `astro/tsconfigs/strict`.

The config MUST include path aliases: `@components/*`, `@layouts/*`, `@lib/*`, `@styles/*`. It MUST include `.astro/types.d.ts` and exclude `dist/`.

#### Scenario: Strict type checking

- GIVEN `tsconfig.json` extends `astro/tsconfigs/strict`
- WHEN TypeScript analyzes any `.ts` or `.astro` file
- THEN strict mode checks are enforced (no implicit any, strict null checks)

#### Scenario: Path aliases resolve

- GIVEN path aliases are configured in `tsconfig.json`
- WHEN a file imports from `@components/Foo`
- THEN TypeScript resolves it to `./src/components/Foo`

### Requirement: Astro Environment Types

The system SHALL define `src/env.d.ts` containing `/// <reference types="astro/client" />` and any custom environment type declarations.

#### Scenario: Type references are available

- GIVEN `src/env.d.ts` exists with Astro type references
- WHEN any `.astro` or `.ts` file imports from `astro:env` or uses `import.meta.env`
- THEN TypeScript provides correct type definitions

### Requirement: Base Layout

The system SHALL define `src/layouts/BaseLayout.astro` that renders a complete HTML5 document shell.

The layout MUST include: `<meta charset>`, `<meta name="viewport">`, `<title>` slot, `<meta name="description">` slot, Google Fonts preconnect links, global CSS import, and a `<slot>` for page content.

#### Scenario: Layout renders valid HTML

- GIVEN `BaseLayout.astro` is imported by a page
- WHEN the page is rendered
- THEN the output is a valid HTML5 document with `<html>`, `<head>`, and `<body>` tags

#### Scenario: Fonts are preconnected

- GIVEN the layout includes Google Fonts links
- WHEN the browser loads the page
- THEN `<link rel="preconnect" href="https://fonts.googleapis.com">` is present
- AND `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` is present
- AND font CSS links for Playfair Display and DM Sans are included

#### Scenario: Global CSS is imported

- GIVEN the layout imports `src/styles/global.css`
- WHEN the page renders
- THEN Tailwind CSS utilities are available to all child components

### Requirement: Landing Page Entry

The system SHALL define `src/pages/index.astro` that imports `BaseLayout.astro` and renders placeholder sections for: Hero, Services, Gallery, Location, Offers, Hours, and Footer.

Each section MUST have an `id` attribute matching its name (e.g., `id="hero"`). Sections SHOULD contain minimal placeholder content with correct semantic HTML.

#### Scenario: Landing page renders

- GIVEN `index.astro` exists and imports `BaseLayout.astro`
- WHEN the dev server or build runs
- THEN the page renders with all 7 placeholder sections visible

#### Scenario: Sections are identifiable by ID

- GIVEN each section has a unique `id` attribute
- WHEN inspecting the rendered HTML
- THEN sections `hero`, `services`, `gallery`, `location`, `offers`, `hours`, and `footer` exist as child elements of `<main>` or `<body>`

### Requirement: Favicon

The system SHALL place `public/favicon.svg` at the project root's public directory.

The favicon SHOULD be a simple SVG icon representing the barbershop brand (scissors, blade, or similar motif) using the gold accent color `#B8963E`.

#### Scenario: Favicon loads in browser

- GIVEN `public/favicon.svg` exists
- WHEN a browser requests `/favicon.svg`
- THEN the SVG file is served successfully
