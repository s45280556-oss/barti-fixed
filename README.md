# BARTI INFRATECH — Billing & Inventory Desktop

**Designed & Developed by KPH Advertising**

A Windows desktop billing application built with Electron, SQLite and a modular service/repository boundary. It works offline and stores the database in Electron's per-user application data directory (not in the install folder).

## Included
- Two shared-workspace accounts (`user1`, `user2`), bcrypt password hashes, password change and session gate.
- Products, customers, GST and Non-GST invoices, customer ledger, payments, GST summaries, CSV export, database backup/restore and configurable company profile.
- CGST/SGST for same-state invoices and IGST for interstate invoices, based on configured company state and selected customer's state.
- Invoice edit with audit record. Editing is blocked once payments are linked; cancelled invoices are retained in history. A linked-payment invoice cannot be cancelled until payments are reversed/refunded outside the app.
- SQLite transactions, WAL, foreign keys, timestamps, audit log and sync-ready UUID-style record IDs.
- GitHub Actions workflow to build a Windows x64 NSIS installer.

## Requirements
- Node.js 22 LTS (recommended) and npm.
- Windows 10/11 for the native installer. Development can run on Windows, macOS or Linux where Electron's native SQLite dependency can be installed.

## Run locally
```bash
npm install
npm test
npm start
```
First-run credentials are `user1` / `ChangeMe@123` and `user2` / `ChangeMe@123`. Change both passwords immediately using **Change password**. They are separate login identities but share the same local company database.

## Build Windows installer
On Windows:
```powershell
npm install
npm test
npm run dist:win
```
The installer is written to `release/`. Or push a tag such as `v1.0.0` / manually run **Build Windows Installer** in GitHub Actions; download the uploaded workflow artifact.

## Data location
The SQLite database is stored at Electron `app.getPath('userData')/barti-infratech.sqlite`. Use Backup & Restore in the app before moving a PC or restoring a backup. Do not copy the database while the app is running; use the built-in backup.

## Important scope notes
- Company address, phone, email, GSTIN, state, state code and invoice prefix are intentionally blank/configurable. Configure them before creating real tax invoices.
- This is GST reporting, not GST return filing or a compliance opinion. Verify tax classification, place-of-supply and invoice content with your accountant before issuing invoices.
- Online synchronization is **not implemented**. Two separate PCs do not share data in this local-only release. `src/main/services` and the preload IPC boundary are structured for a future authenticated API integration; see `docs/BACKEND-INTEGRATION.md`.
- PDF output uses the system print dialog from the invoice view; choose **Save as PDF**. Reports and statements support print-to-PDF. CSV export uses a save dialog and UTF-8 BOM for spreadsheet compatibility.

## Project map
- `src/main/db`: SQLite schema and database lifecycle.
- `src/main/services/core.js`: authentication, repository operations, invoices, payments, ledger and reports.
- `src/main/main.js`: Electron main process and IPC handlers.
- `src/preload/preload.js`: isolated, allow-listed renderer API.
- `src/renderer`: user interface.
- `assets/barti-logo.png`: supplied company logo.
- `tests`: calculation tests.
- `.github/workflows/windows-build.yml`: Windows CI build.

## License
Private project for BARTI INFRATECH. Dependencies retain their respective licenses.

## Verification status
See `docs/TEST-REPORT.md` for exactly what was verified in the packaging environment and what still requires a Windows/Electron end-to-end run. The Windows installer is produced by the included GitHub Actions workflow; no installer EXE is bundled in this source ZIP.
