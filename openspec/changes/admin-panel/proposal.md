# Proposal: Admin Panel (Cloudflare Worker)

## Intent

The barbershop landing page has static placeholder content. The owner needs a way to update services, prices, and offers without code changes or developer intervention. Currently every content edit requires a git commit and redeploy — impractical for a non-technical user.

## Scope

### In Scope
- Cloudflare Worker as authenticated proxy to GitHub API (token in env vars)
- Admin panel UI at `/admin` with password login
- Form-based editing of `content.json` (services, prices, offers)
- Preview-before-save workflow
- Success/error feedback to user

### Out of Scope
- User role management (single password only)
- Image uploads or gallery management
- Real-time preview (save triggers rebuild, not live update)
- Multi-language content
- Analytics or audit logging

## Capabilities

### New Capabilities
- `admin-auth`: Password-protected access to admin panel; Worker validates password before proxying to GitHub API
- `content-management`: Form-based editing of services, prices, offers stored in `content.json`; Worker commits changes to repo via GitHub API
- `admin-ui`: Admin panel page at `/admin` with login screen, edit forms, preview, and feedback

### Modified Capabilities
- None (this is additive — no existing spec-level behavior changes)

## Approach

1. **Cloudflare Worker** (new, separate from Astro build):
   - Endpoint accepts POST with password + edit payload
   - Validates password against Worker env var `ADMIN_PASSWORD`
   - Uses GitHub API (token from env var `GITHUB_TOKEN`) to read/update `src/data/content.json`
   - Returns success/error JSON to admin panel

2. **Admin Panel** (Astro page at `/admin`):
   - Login screen stores session state client-side (no server sessions)
   - Fetches current `content.json` via Worker GET endpoint
   - Renders editable forms for services, prices, offers
   - "Preview" button shows how changes will look
   - "Save" button posts to Worker, shows success/error toast

3. **Data Flow**:
   ```
   Admin Panel → POST to Worker → Worker validates password → Worker calls GitHub API → Worker returns status → Admin shows feedback
   ```

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/pages/admin.astro` | New | Admin panel page with login + edit UI |
| `src/data/content.json` | Modified | Structure extended for editable services/prices/offers |
| `worker/` (new dir) | New | Cloudflare Worker source code |
| `wrangler.toml` | New | Worker deployment config |
| Landing page components | Modified | Read from updated `content.json` structure |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| GitHub API rate limits | Low | Single-user admin; writes are infrequent |
| Worker cold start latency | Low | Single lightweight endpoint; ~100ms max |
| Password brute-force | Low | Single password, low-value target; could add rate limiting later |
| Concurrent edits | Low | Single-user scenario; last-write-wins acceptable |

## Rollback Plan

- Remove `/admin` route from Astro config
- Delete Worker from Cloudflare dashboard
- Revert `content.json` to original structure if modified
- No data loss risk — original content lives in git history

## Dependencies

- Cloudflare account (free tier sufficient)
- GitHub personal access token with repo write permissions

## Success Criteria

- [ ] Owner can log in at `/admin` with password
- [ ] Owner can edit services, prices, and offers via forms
- [ ] Changes persist to `content.json` in repo after save
- [ ] Landing page reflects updated content after rebuild
- [ ] Invalid password shows clear error, no access granted
