# admin-auth Specification

## Purpose

Password-protected access to the admin panel. The Worker validates credentials before proxying requests to the GitHub API.

## Requirements

### Requirement: Password Hash Verification

The system MUST verify admin credentials using a password hash comparison.

- The password MUST be transmitted in the login request body.
- The Worker MUST compare the submitted password against `ADMIN_PASSWORD` env var (plain string comparison is acceptable for single-password scheme).
- The Worker MUST return `401 Unauthorized` for invalid credentials.

#### Scenario: Valid password login

- GIVEN a valid password is provided
- WHEN POST /api/admin/login is called with the correct password
- THEN the Worker returns `200 OK` with a success token
- AND the response includes a session token for subsequent requests

#### Scenario: Invalid password login

- GIVEN an invalid password is provided
- WHEN POST /api/admin/login is called with wrong password
- THEN the Worker returns `401 Unauthorized`
- AND the response body contains an error message "Invalid password"

#### Scenario: Missing password field

- GIVEN no password field is provided in the request
- WHEN POST /api/admin/login is called with empty body
- THEN the Worker returns `400 Bad Request`

---

### Requirement: Session Persistence

The admin panel MUST maintain session state client-side to avoid re-login on page refresh.

- The session token MUST be stored in browser `sessionStorage`.
- The session token MUST be included in the `Authorization` header for all subsequent API calls.
- Session MUST expire when the browser tab is closed.

#### Scenario: Session persists across page refresh

- GIVEN the user has logged in successfully
- WHEN the user refreshes the admin page
- THEN the session token is still valid
- AND the user sees the dashboard without re-login

#### Scenario: Session expires on tab close

- GIVEN the user has logged in successfully
- WHEN the user closes the browser tab
- AND reopens /admin in a new tab
- THEN the user is presented with the login screen again

---

### Requirement: Unauthenticated Access Rejection

The admin dashboard MUST NOT be accessible without valid authentication.

- All endpoints under /api/admin/* (except /login) MUST require a valid session token.
- Unauthenticated requests to protected endpoints MUST return `401 Unauthorized`.

#### Scenario: Dashboard access without token

- GIVEN no session token exists
- WHEN GET /api/admin/content is called without Authorization header
- THEN the Worker returns `401 Unauthorized`

#### Scenario: Dashboard access with expired/invalid token

- GIVEN an invalid token is provided
- WHEN GET /api/admin/content is called with a malformed token
- THEN the Worker returns `401 Unauthorized`
