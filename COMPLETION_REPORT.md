# ShopLedger workshop · Final completion report

**PASS — 3 tickets completed, 26 tests passed, 0 failures, 0 skipped.**

| Ticket | Test file | Result |
|---|---|---|
| 1 · Invoice and GST | [Invoice tests](test/invoice.test.js) | PASS · 9/9 |
| 2 · Order history and Khata | [Order and ledger tests](test/orders-ledger.test.js) | PASS · 9/9 |
| 3 · Stock and cancellation | [Inventory tests](test/inventory.test.js) | PASS · 8/8 |

Run `node --test` from the directory containing `package.json`. The tests use Node's built-in runner and in-memory fixtures. See the [architecture diagram](docs/architecture.svg) and [contributor guide](AGENTS.md).

## Verification evidence

The HTTP checks used isolated application copies with synthetic transactions. Reconciliation used a separate copy of the supplied database. The temporary servers were stopped after verification.

| Scenario | Before | After |
|---|---|---|
| SAVE10 invoice for a ₹963.90 checkout | ₹1,083.24 | ₹963.90 |
| Capped SAVE10 invoice | ₹2,453.22 | ₹2,286.70 |
| FLAT50 invoice | ₹1,165.40 | ₹1,048.04 |
| Invoice without coupon | ₹6,796.80 | ₹6,048.00 |
| GST or total mismatches across 8 non-cancelled orders | 7 | 0 |
| First date in three-order history | 28/12/2021 | 02/02/2022 |
| Inclusive range from 28/12/2021 through 05/01/2022 | 0 orders | 2 orders |
| ₹100 settled plus form input “50” | “10050” | ₹150 |
| Invalid amount “oops” | HTTP 201 | HTTP 400 |
| Buy last sellable unit | HTTP 409 | HTTP 201 |
| Two lines requesting four units with three available | HTTP 201 | HTTP 409 |
| Cancel two units after stock fell from six to four | Four remaining | Six restored |

## Implementation and regression review

1. **Invoice and GST.** `lib/invoice.js` uses checkout's `pricing.computeTotals()` for line taxes, HSN slabs, coupon eligibility, caps, rounding and totals. Genuine discrepancies still trigger reconciliation warnings. Historical reprints depend on current rules because saved lines omit the full tax and discount breakdown.
2. **History and Khata.** `lib/orders.js` compares year-first date keys and breaks same-day ties by descending ID. `lib/ledger.js` validates positive payments to paise precision before changing balances, entries or counters. Cancelling a credit sale preserves independent payments.
3. **Stock and cancellation.** `lib/inventory.js` sums repeated product lines and allows exact sellable quantities. Cancellation restores physical stock using the stored line ID and leaves wholesale reservations untouched. A repeated cancellation returned HTTP 400 without adding stock. The suite retains the existing direct zero-quantity check as a characterization.

## Integrity

The original database SHA-256 matched before and after the workshop. The original project had no `package-lock.json` before or after. No dependencies were added.

```text
5EB8A81A552CA87E4D0A1A5C78AE0312AF93E45CB70F490470A761460C141B09
```
