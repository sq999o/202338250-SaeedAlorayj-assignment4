# Technical documentation

## Page architecture

The public site serves the same static HTML, CSS, SVG and JavaScript files as the repository. Three deferred scripts run after the document has been parsed. The workbench has its own scoped event handlers. A failed GitHub request does not stop the other sections. There is no server application or database.

| Interaction | Input → output | Lifetime |
| --- | --- | --- |
| ALU | Decimal operands and operation → three formats for one result | Current document |
| Featured search | Text → matching project cards and count | Current document |
| Repository browser | Public GitHub JSON → filtered and sorted links | Data in memory, language and ordering in localStorage |
| Theme | Button → page theme and next-action label | localStorage |
| Contact demo | Trimmed fields and email validity → feedback and focus | Current form only |
| Visit timer | Page navigation time → minutes and seconds | Updates only while expanded |

## Fixed-width arithmetic

Operands are whole numbers from 0 through 65535. SLL takes a shift count from 0 through 15. Input events update the bounds and validate both fields before computing. ADD, SUB, XOR and SLL apply their corresponding JavaScript operations to numeric values. The mask `result & 0xffff` keeps the low 16 bits. For example, SUB(0,1) gives −1 before masking and 65535 afterward. Its binary representation has sixteen ones. Binary is grouped into nibbles for legibility. Invalid input hides the old result and displays an explanation. The workbench models four ALU operations, without simulating the processor pipeline or flags.

## API, errors and performance

The page requests up to 100 recently updated public repositories at `https://api.github.com/users/sq999o/repos?sort=updated&per_page=100`. A missing language is grouped under Unspecified. One request fills the in-memory list, and interactions re-render locally. A 12-second timeout, network failure or unsuccessful HTTP response produces a retry button. Empty results have their own message. Repository names and descriptions use text nodes, and links use an encoded repository name. Storage exceptions leave current-session controls usable.

Assets are local, SVG illustrations have intrinsic dimensions and lazy loading, and the app ships without runtime dependencies. The hosted application serves only its runtime files. Presentation media is distributed separately in the repository and is never fetched on page load.

## Compatibility and verification — 28 November 2026

Automated browser checks ran against the project files in Chromium 133 and Firefox 153 at 390 px and 1366 px widths. Both widths passed on both engines. These are emulated viewports. WebKit could not start in the test environment because its system libraries were missing, so Safari and physical iOS devices are unverified.

| Scenario | Verified behavior |
| --- | --- |
| ADD(65535,1), SUB(0,1), XOR(15,5), SLL(1,15) | 0x0000, 0xFFFF, 0x000A, 0x8000 |
| SLL count 16, then 1 | Stale result hidden, then valid output restored |
| Search for Campus | One matching project |
| Simulated HTTP 503, then successful retry | Recoverable error, then three fixture records |
| Language filter, alphabetical sort and refresh | Expected first record and restored selection |
| Theme, contact form and timer | Saved dark theme, required field focus, valid confirmation and visible elapsed time |
| Narrow and wide rendering | No page-level horizontal overflow or uncaught JavaScript errors in these scenarios |

A separate live request returned real public repository data during preparation. Deterministic test fixtures were used to verify the failure and recovery path. Screens in the presentation identify the demonstration conditions where applicable.

## Limits and future work

A deployed contact delivery service would require a backend, privacy controls and abuse protection. The current form explicitly describes its local behavior. A future extension could add additional ALU operations or status flags, then compare results against traces from the original processor.
