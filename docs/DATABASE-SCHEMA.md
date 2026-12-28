# Database Schema Notes

SQLite schema is defined in `src/main/db/schema.js` and initialized on app startup. Foreign keys are enabled and WAL mode is used.

| Table | Purpose |
|---|---|
| users | Login IDs and bcrypt password hashes |
| company | Single company profile and invoice sequence |
| products | Product master, HSN, units, rates and GST rate |
| customers | Customer master and optional opening balance |
| invoices | Header, totals, status, customer snapshot and creator |
| invoice_items | Immutable line snapshot associated with an invoice |
| payments | Payment transactions; optionally linked to an invoice |
| audit_log | Create/edit/cancel/password change event trail |

Money is stored as SQLite REAL rounded to two decimal places by business logic. For high-volume or legally critical deployments, migrate monetary storage to integer paise or fixed-precision DECIMAL in the central database. Invoice item lines snapshot names/rates/HSN at issue time so later master edits do not rewrite old invoices.
