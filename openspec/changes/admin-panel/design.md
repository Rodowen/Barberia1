# Design: Admin Panel (Cloudflare Worker)

## Technical Approach

The admin panel uses a **two-tier architecture**: a Cloudflare Worker acts as an authenticated proxy to the GitHub API, and a static Astro page at `/admin` provides the UI. The Worker is necessary because the Astro site outputs `static` — there are no server-side routes. Content lives in `src/data/content.json` and is committed to the repo via the Worker. The landing page reads this JSON at build time.

## Architecture Decisions

| Decision | Alternatives | Rationale |
|----------|-------------|-----------|
| **Cloudflare Worker** as API proxy | Astro SSR, serverless functions (Vercel/Netlify) | Site is static (`output: 'static'`). Worker is cheapest (free tier), zero-config with Cloudflare Pages, and keeps GitHub token server-side |
| **sessionStorage** for auth token | localStorage, httpOnly cookie | Spec requires tab-close expiry. localStorage persists across tabs; cookies need Worker-side session store |
| **Plain password comparison** in Worker | SHA-256 hash, bcrypt | Single-password scheme, low-value target. Worker env vars are encrypted at rest. Hash adds complexity for negligible security gain |
| **content.json as source of truth** | Database, headless CMS | Owner edits infrequently. JSON is git-versioned, human-readable, and requires zero infrastructure |
| **Optimistic concurrency** (SHA on update) | Pessimistic locking, last-write-wins | GitHub API requires SHA for updates. Prevents silent overwrites if owner has two tabs open |

## Data Flow

```
┌─────────────┐     POST /api/admin/login     ┌──────────────────┐
│  Admin UI   │ ──────────────────────────────→│ Cloudflare Worker│
│  /admin     │ ←─────── { token } ────────────│                  │
│             │                                │  Validates pwd   │
│  Stores     │     PUT /api/admin/content     │  against env var │
│  token in   │ ──────────────────────────────→│                  │
│  sessionStorage                               │  Calls GitHub    │
│             │ ←─────── { sha, ok } ──────────│  API to commit   │
└─────────────┘                                └──────────────────┘
                                                        │
                                                        │ GitHub API
                                                        ▼
                                                 ┌──────────────┐
                                                 │ content.json │
                                                 │ (repo file)  │
                                                 └──────┬───────┘
                                                        │
                                          Cloudflare Pages rebuild
                                                        │
                                                        ▼
                                                 ┌──────────────┐
                                                 │ Landing Page │
                                                 │ reads JSON   │
                                                 │ at build     │
                                                 └──────────────┘
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `worker/src/index.ts` | Create | Worker entry point — routes, auth middleware, GitHub API calls |
| `worker/wrangler.toml` | Create | Worker deployment config with env var bindings |
| `worker/package.json` | Create | Worker dependencies (wrangler for dev/deploy) |
| `src/pages/admin/index.astro` | Create | Admin panel page with login + dashboard |
| `src/components/admin/LoginForm.astro` | Create | Password input + submit button component |
| `src/components/admin/ServiceCard.astro` | Create | Editable service form card |
| `src/components/admin/OfferCard.astro` | Create | Editable offer form card |
| `src/components/admin/Toast.astro` | Create | Success/error feedback toast |
| `src/data/content.json` | Create | Structured content (services + offers) |
| `src/pages/index.astro` | Modify | Import and render services/offers from `content.json` |
| `wrangler.toml` (root) | Create | Pages + Worker binding config |

## Interfaces / Contracts

### Worker API

```
POST /api/admin/login
Body: { "password": "string" }
Response 200: { "token": "string" }
Response 401: { "error": "Invalid password" }
Response 400: { "error": "Password required" }

GET /api/admin/content
Header: Authorization: Bearer {token}
Response 200: { "content": ContentSchema, "sha": "string" }
Response 401: { "error": "Unauthorized" }

PUT /api/admin/content
Header: Authorization: Bearer {token}
Body: { "content": ContentSchema, "sha": "string" }
Response 200: { "sha": "string" }
Response 400: { "error": "Invalid JSON" }
Response 401: { "error": "Unauthorized" }
```

### content.json Schema

```typescript
interface ContentSchema {
  services: Array<{
    id: string;
    name: string;
    description: string;
    price: number;
    active: boolean;
  }>;
  offers: Array<{
    id: string;
    title: string;
    description: string;
    active: boolean;
  }>;
}
```

### Worker Environment Variables

```
GITHUB_TOKEN    — GitHub PAT with repo write scope
GITHUB_REPO     — "owner/repo" format
ADMIN_PASSWORD  — Plain string password for admin access
```

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Worker | Auth, GitHub API proxy, error codes | Manual curl against deployed worker; wrangler dev for local |
| Admin UI | Login flow, form rendering, save feedback | Manual browser testing at localhost:4321/admin |
| Integration | End-to-end save → landing page update | Deploy worker, edit via admin, verify landing rebuilds |
| Build | Static build still works with content.json import | `npm run build` after adding JSON import |

## Migration / Rollout

No migration required. The `src/data/content.json` file is created with current placeholder content matching what's hardcoded in `index.astro`. Landing page rendering changes from hardcoded HTML to JSON-driven — identical visual output on first deploy.

**Phased rollout:**
1. Create `content.json` with current content
2. Deploy Worker to Cloudflare
3. Update `index.astro` to read from JSON
4. Deploy admin page
5. Test end-to-end: edit → save → rebuild → verify

## Open Questions

- [ ] Should the Worker live in the same repo (`worker/` dir) or a separate repo? Same repo is simpler for a single-developer project.
- [ ] What happens if two browser tabs are open simultaneously and both try to save? Optimistic concurrency (SHA check) will reject the second save — this is acceptable for single-user.
