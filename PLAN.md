# Plan

Build a broad case collection and a reproducible TypeScript comparison runner. The first implementation covers phone numbers, dates/timezones, and names. The CLI stays one package with zero production dependencies.

## Milestone 1: prove the workflow across three domains

- [x] Define a machine-readable case format with source kind, exact section, and rule explanation, and validate it.
- [x] Add at least 10 reviewed cases each for phone numbers, dates/time zones, and personal names.
- [x] Include parsing, formatting, validation, and preservation as separate operations.
- [x] Implement adapters for at least two relevant libraries or standard APIs in each domain where comparable implementations exist.
- [x] For names, test preservation and explicit formatting policies. Do not invent a universal name validator or require automatic first/last-name splitting.
- [x] Record exact versions, settings, runtime, locale, timezone, and metadata dependencies.
- [x] Provide one documented command that generates JSON results and a Markdown comparison.
- [x] Run the same command in GitHub Actions and retain reports.
- [x] Verify a clean clone can reproduce the report from locked dependencies.

Evaluate candidate libraries against current APIs, licenses, and maintenance before selecting them. Standard APIs may serve as explicitly labeled reference implementations. If a domain has no comparable implementations, publish the cases and explain the gap.

## Milestone 2: expand coverage

- [x] Add selected source-backed email syntax and length comparisons.
- [ ] Add addresses, money, Unicode operations, large numbers, JSON, CSV, and URLs.
- [ ] Add holidays, recurrence, units, identifiers, and localization.
- [ ] Add source-versioned Japanese holiday exceptions, era boundaries, and invoice-level tax rounding cases.
- [x] Select cases by documented country/territory, separately from parser context.
- [ ] Add stateful scenarios for retries, duplication, ordering, concurrency, and filesystems.
- [ ] Add generated cases and shrinking with a property-testing tool where useful.
- [x] Add regression reports when a library or dataset changes.
- [x] Expand selected EU, North American and East Asian rules with primary evidence.
- [x] Add boundary cases and a generated test inventory.
- [x] Link cases to a rule catalog with per-rule documentation and strict lint.

The [catalog](docs/CATALOG.md) is an open backlog. Coverage is measured by reviewed cases and supported operations, not by claiming to cover every possible bad pattern.

## Milestone 3: make it easy to reuse

- [x] Publish a versioned case package with documented compatibility.
- [x] Publish browsable reports with permalinks to cases and reproduction details.
- [x] Provide public ESM imports and TypeScript declarations, tested from a tarball.
- [x] Deploy the documentation to GitHub Pages.
- [ ] Document adding an adapter without modifying the runner.
- [ ] Automate dependency-update comparisons without automatically accepting changed expectations.

## Before the first release

- [x] Add a lockfile, supported Node.js versions, and a real quickstart.
- [x] Validate case provenance, licensing, and synthetic-data rules.
- [x] Test the runner's classification and failure behavior.
- [x] Bound worker time, output, and JavaScript heap use. Use OS isolation separately for untrusted code.
- [ ] Review public reports for secrets and personal data.
- [ ] Record release notes and publish only results that were actually executed.

No npm package, site, or benchmark result will be presented as available before it exists.
