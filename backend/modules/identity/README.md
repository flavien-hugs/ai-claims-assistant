# Identity bounded context

Owns user accounts, roles (claimant, claims handler, administrator),
authentication, JWT access/refresh sessions with revocation, and the
authorization rules that check resource ownership or a manager's scope. Never
store plaintext passwords and never log passwords or tokens.

The skeleton contains no entity or endpoint yet; they arrive with the identity
backlog issues (#6 to #9).
