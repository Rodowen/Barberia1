# Project Structure Specification

## Purpose

Define the directory layout, naming conventions, and module organization for the Barberia1 project. Ensures consistent structure that scales as components, animations, and features are added.

## Requirements

### Requirement: Directory Layout

The system SHALL create the following directory structure at project root:

```
src/
├── components/        # Astro components (UI)
│   └── .gitkeep
├── layouts/           # Astro layouts (page shells)
├── lib/               # Shared utilities and modules
│   ├── gsap/          # GSAP ESM files (local copy)
│   ├── gsap.ts        # GSAP barrel file
│   └── animations/    # Reusable animation functions
│       └── .gitkeep
├── pages/             # Astro pages (file-based routing)
├── styles/            # Global CSS and Tailwind config
public/                # Static assets (favicon, robots.txt)
```

#### Scenario: All directories exist after scaffold

- GIVEN the project is freshly scaffolded
- WHEN inspecting the directory tree
- THEN `src/components/`, `src/layouts/`, `src/lib/`, `src/pages/`, `src/styles/`, `public/` all exist
- AND `src/lib/gsap/` exists with ESM files
- AND `src/lib/animations/` exists

#### Scenario: Empty directories are preserved

- GIVEN `src/components/` and `src/lib/animations/` have no real files yet
- WHEN `git status` runs
- THEN these directories are tracked (via `.gitkeep` files)

### Requirement: File Naming Convention

All Astro components MUST use PascalCase filenames (e.g., `BaseLayout.astro`, `Hero.astro`). All TypeScript files MUST use camelCase filenames (e.g., `gsap.ts`, `hero.ts`). Configuration files MUST use their conventional names (`astro.config.mjs`, `tsconfig.json`, `package.json`).

#### Scenario: Component files are PascalCase

- GIVEN a new component is created in `src/components/`
- WHEN the file is named
- THEN it uses PascalCase (e.g., `Header.astro`, not `header.astro`)

#### Scenario: Utility files are camelCase

- GIVEN a new utility is created in `src/lib/`
- WHEN the file is named
- THEN it uses camelCase (e.g., `animations.ts`, not `Animations.ts`)

### Requirement: GSAP Module Organization

The `src/lib/gsap/` directory SHALL contain only GSAP ESM distribution files. No custom code MUST be placed in this directory. The `src/lib/gsap.ts` barrel file sits OUTSIDE this directory at `src/lib/gsap.ts`.

#### Scenario: GSAP directory is pure ESM

- GIVEN `src/lib/gsap/` contains copied GSAP files
- WHEN a developer inspects the directory
- THEN only GSAP's own ESM files are present (index.js, gsap-core.js, etc.)
- AND no project-specific code混入 this directory

### Requirement: Animations Module

The `src/lib/animations/` directory SHALL contain reusable animation functions as TypeScript modules. Each animation file SHOULD export a function that accepts a target selector or element and returns a GSAP timeline or tween.

#### Scenario: Animation functions are importable

- GIVEN `src/lib/animations/` contains animation modules
- WHEN a component imports from `../../lib/animations/hero`
- THEN it receives a callable animation function

### Requirement: Static Assets

The `public/` directory SHALL contain static assets served at the root URL. `favicon.svg` MUST be present. `robots.txt` SHOULD be present with default allow-all rules.

#### Scenario: Static files are served

- GIVEN `public/favicon.svg` exists
- WHEN a browser requests `https://domain.com/favicon.svg`
- THEN the file is served without processing or bundling
