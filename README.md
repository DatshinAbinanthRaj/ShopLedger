# ShopLedger — legacy modernization workshop

A small Node.js/Express point-of-sale, inventory, customer-credit (Khata), and GST-invoicing application. This is a portfolio edition of the GeeksforGeeks × OpenAI Build with Codex exercise, not an original greenfield product.

**Workshop participant:** Datshin Abinanth Raj  
**Original codebase:** [JayanGupta/ShopLedger](https://github.com/JayanGupta/ShopLedger). Original contributors and package attribution are retained. The source manifest declares ISC; upstream has no standalone LICENSE file. This edition is published as a GitHub fork with upstream history and authorship intact.

## Demonstrated engineering work

| Ticket | Result |
|---|---|
| Invoice and GST | Reuse checkout pricing; respect configured slabs, coupon caps and reconciliation warnings |
| Order history and Khata | Sort real dates newest first, filter inclusive ranges, validate and add settlements numerically |
| Stock and cancellation | Allow the last sellable unit, block duplicate-line overselling, restore physical stock exactly once |

The historical workshop report records 26/26 passing tests and reconciliation of all eight original sample orders. This edition adds four authorization tests and a newly generated fictional demo with two matching orders. See [the readiness report](PORTFOLIO_READINESS.md).

## Run locally

Requires Node.js 22 or 24, npm, and dependency access.

```bash
npm install
npm test
npm start
```

Open http://127.0.0.1:3000. Use the local demo only. Placing orders modifies the fictional database; keep a copy if you want to reset it. Do not supply real customer or financial data.

Unit tests require no external packages: they use the built-in Node test and assertion modules. Run them with `npm test` or `node --test`. The workflow in `.github/workflows/test.yml` runs the unit tests on Node 22 and 24 for every push and pull request.

## Layout

- `server.js` — Express application and printable invoice endpoint
- `routes/` — products, orders, customers, and reports APIs
- `lib/` — pricing, tax, inventory, orders, customer ledger, persistence, and administration guard
- `public/` — browser user interface
- `data/db.json` — portfolio-only fictional sample
- `test/` — 26 preserved workshop tests and 4 authorization tests
- `docs/architecture.svg` — original workshop architecture, before the portfolio-only administration guard
- `COMPLETION_REPORT.md` — historical workshop evidence, not the current synthetic data
- `AGENTS.md` — contributor instructions

## Safety and scope

The portfolio edition binds to 127.0.0.1 by default. The admin export endpoint is disabled unless SHOPLEDGER_ADMIN_KEY is configured; it accepts an exact Bearer token in the Authorization header, not a query parameter. Other API routes are not a complete authentication or authorization system. Do not expose this demo publicly.

The tax tables are historical exercise configuration, not verified legal GST rates. Historical invoices still depend on current configuration; JSON persistence has no transaction or concurrent-write protection; input validation and frontend escaping need further work. The original zero-quantity characterization intentionally remains.

## Attribution and workflow

This is a derivative workshop contribution, prepared with Codex, not an original competition Build Challenge entry. Keep the workshop submission ZIP separate. The three ticket fixes and their tests are offered upstream as [draft pull request #588](https://github.com/JayanGupta/ShopLedger/pull/588); the portfolio-only changes stay in this fork. [PULL_REQUEST.md](PULL_REQUEST.md) keeps the original draft description.
