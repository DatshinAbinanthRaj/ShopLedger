# ShopLedger contributor guide

This directory contains the Node.js application. Run project commands from here, beside `package.json`. See [the architecture diagram](docs/architecture.svg) for the order flow.

## Code layout

- `server.js` serves `public/`, mounts the four routers under `/api`, and handles `GET /orders/:id/invoice` directly.
- `routes/` handles HTTP input and responses. Keep reusable calculations and state changes in `lib/`.
- `public/index.html`, `public/js/app.js` and `public/css/style.css` implement the browser UI without a build step.
- `config.js` holds shop details, GST slabs, coupons and inventory defaults. The portfolio copy disables admin export unless SHOPLEDGER_ADMIN_KEY is set; never commit secrets.
- Follow the existing CommonJS style, two-space indentation, single quotes and semicolons.

## Sales and invoices

Cart preview in `routes/reports.js` and checkout in `routes/orders.js` call `lib/pricing.js` → `computeTotals()`. Checkout resolves prices from the catalog, validates coupons, allocates discounts across lines and applies GST to discounted amounts. Check `lib/coupons.js` and `lib/tax.js` before changing pricing rules.

Ticket 1 · `lib/invoice.js` uses the same `pricing.computeTotals()` call to build printable rows and totals. Keep coupon caps, eligibility and GST rounding in the shared helpers. Historical orders retain HSN and prices but omit allocated discounts and rates. A config change can affect reprints. Check tax and total with `lib/reports.js` → `getGstReconciliation()`.

## Order history, Khata and stock

- Ticket 2 · `lib/orders.js` compares year-first keys for inclusive date ranges and newest-first sorting. Preserve DD/MM/YYYY display dates and YYYY-MM-DD picker input. Higher order IDs sort first on the same day.
- Ticket 2 · `lib/ledger.js` accepts positive numeric payments and decimal strings from the UI. Validate amounts to paise precision before changing balances, counters or history.
- Ticket 3 · `lib/inventory.js` counts repeated lines together and allows the full sellable quantity. Order lines use `id`. Both sale and cancellation affect physical stock. Preserve wholesale reservations and the duplicate cancellation guard in `orders.cancel()`.

## Verification and data safety

- `npm start` runs `node server.js` on `PORT` or 3000. Importing `server.js` exports the Express app without starting a listener.
- Run `node --test` from this directory. The built-in suites are `test/invoice.test.js`, `test/orders-ledger.test.js` and `test/inventory.test.js`. The `npm test` script runs the same built-in suite. The portfolio copy adds `test/admin-access.test.js`.
- `lib/store.js` rewrites the entire `data/db.json` file. Use in-memory fixtures for library checks and an isolated copy of the app for write-path tests. Keep customer records and financial data out of test output.
- For pricing changes, compare preview, checkout, print and reconciliation with mixed slabs, capped percentage coupons, flat discounts and rounding boundaries.
- For order changes, verify stock and Khata balances before placement and after cancellation. Check that settlements add numeric amounts.

## Portfolio copy

Use fictional sample data only. The server binds to loopback by default. Keep the original workshop ZIP unchanged; the historical architecture diagram and completion report describe that separate workshop version.
