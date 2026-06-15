# admin-ui Specification

## Purpose

Admin panel page at `/admin` with login screen, edit forms for services and offers, preview, and success/error feedback.

## Requirements

### Requirement: Login Screen

The admin panel MUST display a login screen as the initial view.

- The login screen MUST contain a password input field and a submit button.
- The login screen MUST display error messages for invalid credentials.
- The login screen MUST NOT show the dashboard until authentication succeeds.

#### Scenario: Render login form

- GIVEN the user navigates to /admin
- WHEN the page loads without a valid session
- THEN a password input and "Iniciar Sesión" button are displayed

#### Scenario: Submit valid password

- GIVEN the user enters a valid password
- WHEN they click the submit button
- THEN the login screen transitions to the dashboard

#### Scenario: Submit invalid password

- GIVEN the user enters an invalid password
- WHEN they click the submit button
- THEN an error message "Contraseña incorrecta" is displayed
- AND the user remains on the login screen

---

### Requirement: Dashboard with Editable Forms

The dashboard MUST display editable forms for services and offers.

- Services MUST be editable with fields: name, description, price.
- Offers MUST be editable with fields: title, description, active toggle.
- Each item MUST be visually separated as a distinct card.
- A "save" button MUST be present to submit all changes.

#### Scenario: Display services list

- GIVEN the user is authenticated and on the dashboard
- WHEN content is loaded
- THEN all services are displayed with editable name, description, and price fields

#### Scenario: Display offers list

- GIVEN the user is authenticated and on the dashboard
- WHEN content is loaded
- THEN all offers are displayed with editable title, description, and active toggle

#### Scenario: Edit a service field

- GIVEN a service is displayed with current values
- WHEN the user modifies the price field from 25 to 30
- THEN the field reflects the new value locally

---

### Requirement: Save and Confirmation

The system MUST support saving changes with confirmation feedback.

- The save button MUST trigger a PUT request to the Worker.
- A success toast MUST appear on successful save.
- An error toast MUST appear on failed save.
- The save button MUST be disabled during the save operation to prevent double-submits.

#### Scenario: Save changes successfully

- GIVEN the user has made edits to services/offers
- WHEN they click "Guardar" and the Worker returns success
- THEN a success toast "Cambios guardados" is displayed
- AND the save button re-enables

#### Scenario: Save fails with network error

- GIVEN the user has made edits
- WHEN they click "Guardar" and the network request fails
- THEN an error toast "Error de conexión. Intenta de nuevo." is displayed
- AND the user's edits are preserved in the form

#### Scenario: Save fails with auth error

- GIVEN the user's session has expired
- WHEN they click "Guardar"
- THEN an error toast "Sesión expirada. Inicia sesión de nuevo." is displayed
- AND the user is returned to the login screen

---

### Requirement: Responsive Design

The admin panel MUST be usable on both desktop and mobile devices.

- The layout MUST adapt to viewport width below 768px.
- Form fields MUST stack vertically on mobile.
- Touch targets MUST be at least 44x44px on mobile.

#### Scenario: Mobile layout renders correctly

- GIVEN the user views /admin on a 375px-wide viewport
- WHEN the dashboard loads
- THEN form fields stack vertically and are fully readable
- AND buttons are tappable with minimum 44px touch targets

#### Scenario: Desktop layout renders correctly

- GIVEN the user views /admin on a 1200px-wide viewport
- WHEN the dashboard loads
- THEN form fields are laid out in a multi-column grid
