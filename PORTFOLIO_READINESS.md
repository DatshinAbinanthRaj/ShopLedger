# Portfolio readiness — local verification

Prepared for Datshin Abinanth Raj, 19 December 2026.

## Results

- Original 28-file workshop archive preserved.
- Original archive: 26/26 tests passed in an isolated extraction.
- Portfolio edition: 30/30 tests passed with Node 24, including four authorization tests.
- Synthetic portfolio fixture: two orders checked, zero invoice mismatches.
- npm test fixed; CI workflow configured for Node 22 and 24, not yet executed on GitHub.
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

Upstream repository is public; the connected account has read but not push permissions there. No installed fork was found and the terminal is not authenticated for GitHub. The manifest declares ISC, but a standalone LICENSE at upstream's standard path was not found. Confirm license text/permission and create or connect a fork before publication.

No repository, pull request or external competition submission was created. Hosted CI and live HTTP integration tests for the portfolio changes have not been verified. This is a local, private portfolio candidate.
