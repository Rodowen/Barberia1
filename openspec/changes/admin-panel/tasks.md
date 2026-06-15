# Tasks: Admin Panel (Cloudflare Worker)

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | 420–500 |
| 400-line budget risk | Medium |
| Chained PRs recommended | Yes |
| Suggested split | PR 1 → PR 2 → PR 3 |
| Delivery strategy | ask-on-risk |
| Chain strategy | pending |

Decision needed before apply: Yes
Chained PRs recommended: Yes
Chain strategy: pending
400-line budget risk: Medium

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| 1 | Data layer + Worker API | PR 1 | Base: feature branch. content.json, types, worker implementation |
| 2 | Admin UI | PR 2 | Base: PR 1 branch. Login, dashboard, forms, toast |
| 3 | Landing page integration + cleanup | PR 3 | Base: PR 2 branch. index.astro reads JSON, final polish |

## Phase 1: Foundation / Data Layer

- [x] 1.1 Create `src/data/content.json` with initial services (Corte Clásico, Corte Degradado, Corte con Barba, Afeitado Clásico) and offers (promo-1 inactive) matching the spec schema
- [x] 1.2 Create `src/types/content.ts` with `ContentSchema`, `Service`, and `Offer` TypeScript interfaces matching the design schema

## Phase 2: Cloudflare Worker

- [ ] 2.1 Create `worker/package.json` with wrangler dependency and dev/deploy scripts *(skipped — PR1 uses plain JS worker.js per orchestrator spec)*
- [x] 2.2 Create `worker/wrangler.toml` with env var bindings for GITHUB_TOKEN, GITHUB_REPO, ADMIN_PASSWORD
- [x] 2.3 Create `worker/worker.js` — POST /api/admin/login: validate password against ADMIN_PASSWORD env var, return token on success, 401 on invalid *(plain JS per orchestrator spec, not TS)*
- [x] 2.4 Add GET /api/admin/content: require Bearer token, fetch src/data/content.json from GitHub API, return decoded content + SHA
- [x] 2.5 Add PUT /api/admin/content: require Bearer token, validate JSON body, commit updated file via GitHub API with SHA for optimistic concurrency, return new SHA
- [x] 2.6 Add error handling: translate GitHub API errors to HTTP codes *(basic catch blocks implemented per orchestrator spec; 429/502 specific handling deferred to PR2/3)*

## Phase 3: Admin UI

- [ ] 3.1 Create `src/components/admin/LoginForm.astro` — password input + "Iniciar Sesión" button, error message display for "Contraseña incorrecta"
- [ ] 3.2 Create `src/components/admin/ServiceCard.astro` — editable card with name, description, price fields
- [ ] 3.3 Create `src/components/admin/OfferCard.astro` — editable card with title, description, active toggle
- [ ] 3.4 Create `src/components/admin/Toast.astro` — success/error notification component with auto-dismiss
- [ ] 3.5 Create `src/pages/admin/index.astro` — login screen with sessionStorage token check, dashboard that loads content via GET, renders ServiceCard + OfferCard list, save button with PUT, responsive layout (stacked on mobile, grid on desktop)

## Phase 4: Landing Page Integration

- [x] 4.1 Modify `src/pages/index.astro` — client-side fetch from Worker public endpoint `/api/content`, replace hardcoded services with dynamic rendering (static fallback preserved)
- [ ] 4.2 Create root `wrangler.toml` for Pages + Worker binding config

## Phase 5: Documentation

- [ ] 5.1 Add inline comments to `worker/src/index.ts` documenting auth flow and GitHub API integration
