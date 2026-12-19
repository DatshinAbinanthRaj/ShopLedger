# Portfolio readiness — local verification

Prepared for Datshin Abinanth Raj, 19 December 2026.

## Results

- Original 28-file workshop archive preserved.
- Original archive: 26/26 tests passed in an isolated extraction.
- Portfolio edition: 30/30 tests passed with Node 24, including four authorization tests.
- Synthetic portfolio fixture: two orders checked, zero invoice mismatches.
- npm test fixed; the CI workflow passed 30/30 on Node 22 and 24 in its [first hosted run](https://github.com/DatshinAbinanthRaj/ShopLedger/actions/runs/50515740941).
- The standalone SVG was parsed as XML; the workshop diagram is retained as historical documentation.
- No new third-party dependencies introduced.
- Original database, shop contact details and embedded admin credential are not included in the portfolio working copy.

## Security review

| Finding | Treatment |
|---|---|
| Hardcoded admin credential and URL-query authorization | Remove credential, default-disabled export, exact Bearer header |
| Default server exposure | Bind to loopback by default |
| Source dataset contact and transaction information | Replace with explicitly fictional records; retain original archive privately |
| Customer/order API access control | Not implemented; local demo only |
| Frontend innerHTML and input validation | Further escaping/validation review needed before any public deployment |
| JSON writes | No atomic writes or concurrency controls; no production use |
| Historical invoice reproducibility | Configuration changes can change reprints |
| Dependency lockfile / audit | Original archive had no lockfile. No resolved dependency audit performed |
| Tax compliance | Exercise rules only; not independently validated against current law |

## Publication status

Published on 19 December 2026 as the fork [DatshinAbinanthRaj/ShopLedger](https://github.com/DatshinAbinanthRaj/ShopLedger), branch `feature/workshop-ticket-fixes`. The fork's `main` branch is unmodified upstream code and data. The manifest declares ISC; upstream has no standalone LICENSE file, and its repository description invites participants to fork it.

The three ticket fixes and their tests were opened upstream as [draft pull request #588](https://github.com/JayanGupta/ShopLedger/pull/588) from the branch `workshop/ticket-fixes`. The portfolio-only changes (admin guard, loopback default, fictional data, CI workflow, documentation) are not part of that pull request. No external competition submission was created.

Hosted CI passed. HTTP behaviour was smoke-tested locally (product list, invoice page, admin export refused without a key) but has no automated integration tests.
