# Security Specification — Budderfly Collection Firestore

## Data Invariants
1. Both `newsletter_subscribers` and `wholesale_inquiries` contain PII (`email`, `contactName`, `organization`). No unauthenticated or non-admin client may ever `get`, `list`, `update`, or `delete` documents in either collection.
2. Public visitors may only `create` valid intake records using strict allowlisted keys, verbatim size/regex bounds, and `createdAt == request.time`.
3. `WholesaleInquiry.status` must always start as `'new'` on creation; only a verified admin (`email_verified == true` and matching `ericlamarthomas@gmail.com`) may transition `status` between `'new'`, `'reviewed'`, and `'archived'` while updating `updatedAt == request.time`.
4. Once `WholesaleInquiry.status` reaches terminal `'archived'`, no further updates are allowed.
5. Immutable fields (`createdAt`, `referenceCode`, `partnerType`, `contactName`, `organization`, `email`, `estimatedUnits`, `notes`) can never be changed after creation.

## Dirty Dozen Payloads (Must All Return `PERMISSION_DENIED`)
1. Unauthenticated `get` on `/newsletter_subscribers/sub_1` (PII read attempt).
2. Unauthenticated `list` on `/wholesale_inquiries` (PII scraping attempt).
3. Signed-in non-admin `get` on `/wholesale_inquiries/inq_1` (lateral PII leak).
4. Admin email spoof with `email_verified: false` reading `/newsletter_subscribers`.
5. `create` newsletter subscriber with shadow field `{ email: "a@b.com", source: "footer_dispatch", createdAt: serverTime, isAdmin: true }`.
6. `create` newsletter subscriber with spoofed `createdAt` timestamp (client clock instead of `request.time`).
7. `create` newsletter subscriber with invalid email `"not-an-email"` or > 254 chars.
8. `create` newsletter subscriber with poisoned document ID (> 128 chars or spaces/symbols).
9. `create` wholesale inquiry with pre-escalated `status: "reviewed"` instead of `"new"`.
10. `create` wholesale inquiry with invalid `referenceCode` (`"FAKE-1"`).
11. `create` wholesale inquiry with `notes` > 2000 characters (resource exhaustion).
12. Admin `update` on archived wholesale inquiry or modifying immutable `email` field.
