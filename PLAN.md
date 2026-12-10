# Plan

Build a broad case collection and a reproducible TypeScript comparison runner. The project is not limited to phone numbers.

## Milestone 1: prove the workflow across three domains

- [ ] Define a machine-readable case format and validate it.
- [ ] Add at least 10 reviewed cases each for phone numbers, dates/time zones, and personal names.
- [ ] Include parsing, formatting, validation, and preservation as separate operations.
- [ ] Implement adapters for at least two relevant libraries or standard APIs in each domain where comparable implementations exist.
- [ ] For names, test preservation and explicit formatting policies. Do not invent a universal name validator or require automatic first/last-name splitting.
- [ ] Record exact versions, settings, runtime, locale, timezone, and metadata dependencies.
- [ ] Provide one documented command that generates JSON results and a Markdown comparison.
- [ ] Run the same command in GitHub Actions and retain reports.
- [ ] Verify a clean clone can reproduce the report from locked dependencies.

Evaluate candidate libraries against current APIs, licenses, and maintenance before selecting them. Standard APIs may serve as explicitly labeled reference implementations. If a domain has no comparable implementations, publish the cases and explain the gap.

## Milestone 2: expand coverage

- [ ] Add addresses, email, money, Unicode, large numbers, JSON, CSV, and URLs.
- [ ] Add holidays, recurrence, units, identifiers, and localization.
- [ ] Add stateful scenarios for retries, duplication, ordering, concurrency, and filesystems.
- [ ] Add generated cases and shrinking with a property-testing tool where useful.
- [ ] Add regression reports when a library or dataset changes.

The [catalog](docs/CATALOG.md) is an open backlog. Coverage is measured by reviewed cases and supported operations, not by claiming to cover every possible bad pattern.

## Milestone 3: make it easy to reuse

- [ ] Publish a versioned case package with documented compatibility.
- [ ] Publish browsable reports with permalinks to cases and reproduction details.
- [ ] Document adding an adapter without modifying the runner.
- [ ] Automate dependency-update comparisons without automatically accepting changed expectations.

## Before the first release

- [ ] Add a lockfile, supported Node.js versions, and a real quickstart.
- [ ] Validate case provenance, licensing, and synthetic-data rules.
- [ ] Test the runner's classification and failure behavior.
- [ ] Isolate hostile inputs with time, output, and memory limits.
- [ ] Review public reports for secrets and personal data.
- [ ] Record release notes and publish only results that were actually executed.

No npm package, site, or benchmark result will be presented as available before it exists.
