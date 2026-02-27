# Research: User Login (UC-02)

## Decision 1: Authentication feedback strategy

- Decision: Use one shared error response for unknown username and wrong
  password (`Invalid username or password`).
- Rationale: Prevents account enumeration and keeps feedback clear.
- Alternatives considered: Distinct errors for missing username vs wrong
  password; rejected due to security leakage.

## Decision 2: Login submission validation

- Decision: Require non-empty username and password before authentication call.
- Rationale: Avoids unnecessary backend checks and gives fast user feedback.
- Alternatives considered: Backend-only validation; rejected for weaker UX.

## Decision 3: Post-authentication navigation

- Decision: Redirect successful users to role-specific home page from returned
  account profile.
- Rationale: Matches UC-02 success condition and supports actor-specific
  workflows.
- Alternatives considered: Redirect everyone to one generic page; rejected
  because UC-02 expects user home page.
