# content-management Specification

## Purpose

Form-based editing of services, prices, and offers stored in `content.json`. The Worker commits changes to the repo via GitHub API.

## Data Structure

```json
{
  "services": [
    {
      "id": "corte-clasico",
      "name": "Corte Clásico",
      "description": "Corte tradicional con tijera y máquina. Incluye lavado.",
      "price": 25,
      "active": true
    }
  ],
  "offers": [
    {
      "id": "promo-1",
      "title": "Martes de Descuento",
      "description": "20% en todos los cortes",
      "active": false
    }
  ]
}
```

## Requirements

### Requirement: Worker Proxy Endpoints

The Worker MUST expose three endpoints for admin operations:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/admin/login` | POST | Authenticate and return session token |
| `/api/admin/content` | GET | Read current `content.json` |
| `/api/admin/content` | PUT | Update `content.json` |

#### Scenario: GET content returns current state

- GIVEN the user is authenticated
- WHEN GET /api/admin/content is called with a valid token
- THEN the Worker returns `200 OK` with the full `content.json` contents
- AND the response includes the current SHA of the file (for GitHub API updates)

#### Scenario: PUT content updates the file

- GIVEN the user is authenticated with a valid token
- AND the content payload is valid JSON matching the schema
- WHEN PUT /api/admin/content is called with new content
- THEN the Worker commits the updated file to the repo via GitHub API
- AND the Worker returns `200 OK` with the new file SHA

#### Scenario: PUT content with invalid JSON

- GIVEN the user is authenticated
- WHEN PUT /api/admin/content is called with malformed JSON
- THEN the Worker returns `400 Bad Request`

---

### Requirement: GitHub API Integration

The Worker MUST use GitHub API to read and update `src/data/content.json`.

- The Worker MUST read the file SHA before updates (optimistic concurrency).
- The Worker MUST use `GITHUB_TOKEN` env var for authentication.
- The file path MUST be `src/data/content.json`.

#### Scenario: Read file from GitHub

- GIVEN the Worker needs current content
- WHEN GET /api/admin/content is called
- THEN the Worker fetches `GET /contents/src/data/content.json` from GitHub API
- AND returns the decoded content with the file SHA

#### Scenario: Update file via GitHub API

- GIVEN new content is submitted
- WHEN PUT /api/admin/content is called
- THEN the Worker calls `PUT /contents/src/data/content.json` with SHA + base64-encoded content
- AND returns the new file SHA on success

#### Scenario: GitHub API rate limit hit

- GIVEN the GitHub API returns 403 with rate limit headers
- WHEN a content request is made
- THEN the Worker returns `429 Too Many Requests`
- AND the response includes a retry-after estimate

---

### Requirement: Error Handling

The system MUST handle network and API errors gracefully.

- GitHub API errors MUST be translated to appropriate HTTP status codes.
- Network failures MUST return `502 Bad Gateway`.
- Auth token expiry MUST return `401 Unauthorized` (not 403).

#### Scenario: GitHub API returns 404

- GIVEN the content file does not exist in the repo
- WHEN GET /api/admin/content is called
- THEN the Worker returns `404 Not Found`

#### Scenario: GitHub API token is invalid

- GIVEN the GITHUB_TOKEN env var is invalid or expired
- WHEN any content request is made
- THEN the Worker returns `502 Bad Gateway`
- AND the response includes an error message indicating GitHub authentication failure
