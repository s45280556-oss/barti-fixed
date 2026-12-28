# User Guide

## Login and accounts
Sign in with `user1` or `user2`. Both users share the same company records on this PC. Change the initial password for each account. Use Logout when leaving the workstation.

## Setup order
1. Open Company Settings and fill in verified company details, especially State and State Code.
2. Add products with HSN, unit, selling rate and applicable GST percentage.
3. Add customers with their correct State and GSTIN (where applicable).
4. Create invoices.

## Invoices
Choose GST Tax Invoice or Non-GST Invoice. Add one or more products and edit quantity, rate, discount and GST rate as appropriate. GST tax is calculated on the discounted taxable value. The application allocates invoice numbers using the configured prefix. Save the invoice and use View / Print from All Invoices. In the print window select Save as PDF or a printer.

Same-state comparison uses the configured company State and customer State. Same-state tax is split into CGST and SGST; different-state tax is IGST. If either state is blank or inconsistent, correct company/customer settings before issuing invoices. Non-GST invoices have zero GST and are excluded from GST reports.

## Editing and cancellation
Invoices without linked payments can be edited; changes are written to the audit log. An invoice with payments is locked against editing so its accounting history is not silently changed. Cancellation is blocked if payments are linked; first resolve/refund those payments using your accounting process. Cancelled invoices remain in records but are excluded from GST reports and dashboard sales totals.

## Payments and customer ledger
Receive payment against an open invoice for partial or full settlement, or record a customer on-account payment without selecting an invoice. The invoice balance is recalculated in the same database transaction. Customer Ledger displays opening balance, invoice debits, payment credits and running balance. On-account payments appear in the customer's ledger.

## GST Reports
Choose a date range and generate invoice-wise and HSN-wise summaries. Only issued GST invoices are included. Non-GST and cancelled invoices are excluded. Export CSV for Excel-compatible analysis or print the report to PDF.

## Backups
Create a backup from Backup & Restore. Keep copies on separate secure storage. Restore replaces the current local database and should be used carefully.
