# GSAP Animation Specification

## Purpose

Define the GSAP animation framework setup: local ESM file management, barrel file with plugin registration, and import conventions for Astro components. This establishes the animation foundation without implementing specific animations.

## Requirements

### Requirement: GSAP ESM Files

The system SHALL contain GSAP ESM distribution files in `src/lib/gsap/`. Files MUST be copied from `D:\Desarrollo\Proyectos\_libs\gsap-public\esm\`.

Required files: `index.js`, `gsap-core.js`, `ScrollTrigger.js`, `Observer.js`, `CSSPlugin.js`.

#### Scenario: ESM files exist in project

- GIVEN GSAP ESM files are copied to `src/lib/gsap/`
- WHEN the project builds
- THEN Vite resolves GSAP imports from the local `src/lib/gsap/` directory
- AND no external CDN or node_modules GSAP dependency is required

#### Scenario: Internal relative imports resolve

- GIVEN GSAP ESM files use relative imports (e.g., `./gsap-core.js`)
- WHEN Vite bundles the project
- THEN all internal GSAP references resolve correctly without configuration

### Requirement: GSAP Barrel File

The system SHALL define `src/lib/gsap.ts` as the centralized GSAP entry point.

The barrel file MUST import `gsap` and `ScrollTrigger` from the local ESM files. It MUST call `gsap.registerPlugin(ScrollTrigger)` at module load time. It MUST re-export `gsap` and `ScrollTrigger` as named exports.

#### Scenario: Barrel file exports GSAP core

- GIVEN `src/lib/gsap.ts` imports and re-exports `gsap`
- WHEN any component imports `import { gsap } from "../lib/gsap"`
- THEN the `gsap` object is available with full functionality

#### Scenario: Barrel file registers ScrollTrigger

- GIVEN `gsap.registerPlugin(ScrollTrigger)` runs in the barrel file
- WHEN any component imports `gsap` from the barrel
- THEN `ScrollTrigger` is already registered and ready to use
- AND no duplicate `registerPlugin` calls are needed in components

#### Scenario: ScrollTrigger is exported

- GIVEN `src/lib/gsap.ts` re-exports `ScrollTrigger`
- WHEN a component imports `import { ScrollTrigger } from "../lib/gsap"`
- THEN the `ScrollTrigger` object is available for direct use

### Requirement: Import Convention

Astro components SHALL import GSAP from `../lib/gsap` (or appropriate relative path). Direct imports from `src/lib/gsap/` ESM files MUST NOT be used in component code.

#### Scenario: Correct import path used

- GIVEN a component in `src/components/landing/Hero.astro`
- WHEN it imports GSAP
- THEN it uses `import { gsap } from "../../lib/gsap"` (relative to component)
- AND does NOT import directly from `src/lib/gsap/index.js`

### Requirement: ScrollToPlugin Ready

The system SHOULD include `ScrollToPlugin` in the GSAP barrel file if the ESM files contain it. If present, it MUST be registered alongside ScrollTrigger.

#### Scenario: ScrollToPlugin is available

- GIVEN ScrollToPlugin ESM file exists in `src/lib/gsap/`
- WHEN the barrel file is built
- THEN `ScrollToPlugin` is imported, registered, and exported

### Requirement: Client-Side Execution

GSAP imports MUST only execute on the client side. In Astro components, GSAP usage MUST be inside `<script>` or `<script type="module">` tags, NOT in the frontmatter (server-side) code block.

#### Scenario: GSAP does not run server-side

- GIVEN GSAP requires `window` and `document` objects
- WHEN an Astro component renders on the server
- THEN no GSAP code executes during server-side rendering
- AND no `window is not defined` errors occur

#### Scenario: GSAP runs after DOM ready

- GIVEN a component uses `<script>` with GSAP imports
- WHEN the page loads in the browser
- THEN the script executes after the DOM is available
- AND GSAP animations can target DOM elements
