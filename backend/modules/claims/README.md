# Claims bounded context

Owns the claim aggregate, the core domain: declarations, claim types, business
statuses and the allowed status workflow, the `CLM-YYYY-NNNNNN` reference and
optimistic concurrency through `version`. Status changes only go through
`Claim.transition_to`; AI Assessment never changes a claim status nor makes a
compensation decision.

Reference uniqueness belongs to the persistence adapter, and access filtering by
owner or manager scope relies on Identity. The persistence adapter and the HTTP
router stay empty until the database and Claims API issues are implemented.
