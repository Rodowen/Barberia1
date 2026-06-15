# Proposal: Redesign Landing — Premium Dark Luxury

## Intent

The current Barberia1 landing page has a solid dark/gold foundation but feels template-generic. Sections blend together, typography is safe, animations are basic, and spacing is monotonous. The goal is to elevate the existing design into a premium, luxury-barbershop aesthetic — like a high-end hotel lounge — while preserving brand identity (#0A0A0A, #B8963E gold, Playfair Display + DM Sans pairing).

## Scope

### In Scope
- Hero section: parallax background, animated text reveal (clip-path), grain texture overlay
- Typography: dramatic scale via clamp(), letter-spacing variations, Playfair italic accents
- Section transitions: diagonal/wave dividers, subtle background patterns between sections
- Gallery: cinematic aspect ratios (16:9, 21:9), gradient overlays, mix-blend-mode effects
- Micro-interactions: magnetic hover on buttons, card tilt, scroll-linked reveals
- Spacing rhythm: varied section padding (8rem–12rem), increased whitespace

### Out of Scope
- Complete layout restructuring or navigation redesign
- New page routes or additional pages
- Backend/Worker changes (services API stays as-is)
- New image assets (work with existing gallery images)
- Dark/light theme toggle

## Capabilities

### New Capabilities
- `premium-typography`: Dramatic type scale with clamp(), letter-spacing, italic accents, responsive sizing
- `parallax-hero`: Parallax scrolling background, clip-path text reveal, grain texture overlay
- `section-transitions`: Diagonal/wave SVG dividers and subtle background patterns between sections
- `cinematic-gallery`: Mixed aspect ratios (16:9, 21:9), gradient overlays, blend-mode treatments
- `micro-interactions`: Magnetic hover effects, card tilt, scroll-linked GSAP animations

### Modified Capabilities
None — no existing specs in `openspec/specs/`.

## Approach

Follow **Premium Dark Luxury** from exploration. Build on existing Tailwind 4 + GSAP stack:

1. Extend `global.css` theme with tertiary color (#2A2520), grain texture utility, and clamp-based type scale
2. Refactor `index.astro` sections with varied spacing, dividers, and enhanced markup
3. Expand `animations.ts` with parallax, ScrollTrigger reveals, and micro-interaction handlers
4. Apply cinematic image treatments via CSS (aspect-ratio, gradient overlays, mix-blend-mode)
5. Use `prefers-reduced-motion` for accessibility; progressive enhancement for clip-path/mix-blend

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/styles/global.css` | Modified | Theme tokens, type scale, grain texture, divider utilities |
| `src/pages/index.astro` | Modified | Section markup, spacing, dividers, gallery structure |
| `src/lib/animations.ts` | Modified | Parallax, ScrollTrigger, magnetic hover, card tilt |
| `src/layouts/BaseLayout.astro` | Minor | Grain overlay layer, preconnect for performance |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| GSAP parallax hurts mobile perf | Medium | `prefers-reduced-motion`, disable on `<=768px`, lazy init |
| Large headings wrap poorly on mobile | Medium | clamp() type scale, test at 320px–480px breakpoints |
| Clip-path/mix-blend-mode unsupported | Low | Progressive enhancement, opacity fallback |
| New spacing breaks existing responsive layout | Medium | Audit all breakpoints after spacing changes |

## Rollback Plan

1. `git stash` or revert the commit touching the 4 files
2. Site falls back to current design (no data or backend changes affected)
3. No migration needed — all changes are CSS/HTML/JS frontend

## Dependencies

- GSAP + ScrollTrigger (already installed via `gsap` package)
- No new dependencies required

## Success Criteria

- [ ] Hero section renders parallax effect on desktop, gracefully degrades on mobile
- [ ] Heading typography uses clamp() with visible scale difference from current design
- [ ] At least 3 section transitions (dividers or patterns) break visual monotony
- [ ] Gallery images display in cinematic aspect ratios with overlay treatment
- [ ] Micro-interactions (magnetic hover, card tilt) are perceptible and smooth
- [ ] Lighthouse Performance score remains ≥ 80 on mobile
- [ ] No layout regressions at 320px, 768px, 1024px, 1440px breakpoints
