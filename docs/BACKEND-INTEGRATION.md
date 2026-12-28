# Future Central Backend Integration

## Current boundary
The current release is local-first. Electron main process owns SQLite and business services; renderer code only calls an allow-listed preload API. Do not expose SQLite or Node APIs to the renderer. `src/main/services/core.js` is the business-logic boundary and should be split into repository interfaces when adding a remote provider.

## Recommended target
- HTTPS API (for example Node.js/Fastify or NestJS) backed by PostgreSQL.
- Central company/workspace ID on every business record.
- Authenticated users with server-issued short-lived access tokens and refresh-token rotation. Do not reuse the local default credentials in production.
- Server-side authorization for every workspace and record operation.
- TLS, rate limiting, audit events, encrypted secrets and automated database backups.

## Sync-ready fields
The local schema uses stable text IDs, created_at/updated_at timestamps, user references where appropriate, and an audit log. For robust multi-device sync, add to every synchronized table:
- `workspace_id TEXT NOT NULL`
- `sync_version INTEGER NOT NULL DEFAULT 1`
- `deleted_at TEXT NULL` (tombstone instead of hard delete)
- `server_updated_at TEXT NULL`

Use server-generated canonical timestamps and optimistic concurrency (ETag/version). Never use last-write-wins for invoices or payments without an explicit conflict workflow.

## Suggested API contract
- `POST /v1/auth/login`, `POST /v1/auth/refresh`, `POST /v1/auth/logout`
- `GET/PUT /v1/company`
- `GET/POST/PATCH /v1/products`, `GET/POST/PATCH /v1/customers`
- `GET/POST/PATCH /v1/invoices`; `POST /v1/invoices/:id/cancel`
- `GET/POST /v1/payments`; payment reversals should be separate immutable records
- `GET /v1/reports/gst?from=&to=`
- `GET /v1/sync/changes?cursor=` and `POST /v1/sync/push`

All requests must be scoped to the authenticated workspace. Invoice creation, item insertion and initial payment must be one server-side transaction. Payment idempotency keys are required to prevent duplicate submission after network retries.

## Configuration
Add an environment/config provider for `BARTI_API_BASE_URL`, `BARTI_API_ENV` and secure token storage. Keep credentials and tokens out of source control and logs. A future `RemoteRepository` should implement the same methods as the current local repository. Add explicit Local / Online mode selection and a sync queue; do not silently switch storage providers.

## Conflict and migration plan
1. Provision a workspace and map the two user accounts on the server.
2. Back up local SQLite and validate schema version.
3. Upload a one-time snapshot with stable local IDs and preserve audit history.
4. Verify record counts, invoice totals, payment totals and customer balances before cutover.
5. Switch both PCs to online mode only after reconciliation.
6. Retain local read-only backup and provide conflict resolution for simultaneous edits.

This document is an integration plan, not a claim that remote synchronization exists in this build.
