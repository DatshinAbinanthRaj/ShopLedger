# Draft pull request — Fix three ShopLedger workshop ticket groups

## Summary

- Reuse shared checkout pricing for printable invoices, including GST and coupon caps.
- Correct chronological order history, inclusive date filters and Khata settlement arithmetic.
- Allow exact sellable stock, aggregate duplicate cart lines and restore inventory only once when cancelling.
- Add 26 regression/characterization tests and workshop architecture documentation.

## Verification

- Original archive: independently executed all 26 tests successfully.
- Original workshop report: recorded eight out of eight matching invoice totals after implementation.
- Portfolio edition: all 30 tests passed locally, including four extra authorization tests.

The portfolio edition adds local-only defaults, a header-based admin export guard, fictional data and a unit-test workflow. Those are follow-up changes, not necessarily suitable for inclusion in an upstream ticket-only PR; separate them into another branch if requested by maintainers.

## Publication instructions

1. Confirm upstream reuse and redistribution terms; preserve attribution.
2. Open https://github.com/JayanGupta/ShopLedger and fork it under the intended account.
3. Clone the fork, create a feature branch, compare the workshop changes against the actual upstream revision, and apply only the intended changes. Do not upload the original database or credentials.
4. Commit reviewable changes and run npm test. Check the diff for personal data and secrets.
5. Push to the fork, confirm CI passes, and open a draft pull request if the maintainer welcomes contributions.
6. Do not claim that the original application is your own original project.

This file is the original draft. The pull request was later opened as [draft #588](https://github.com/JayanGupta/ShopLedger/pull/588) with a shorter description covering the ticket fixes only. It references upstream issues #1, #2 and #3 without closing directives.
