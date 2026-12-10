# Changelog

Notable changes and release compatibility notes.

## 0.2.0 — 2026-12-10

- Add English and Japanese explanations for every rule, country/ID indexes and measured failure examples.
- Improve documentation navigation, narrow reading width and filterable result tables.
- Add optional Day.js and date-fns comparisons, including selected older versions.
- Separate CLI option, case and report-diff handling without changing its interface.
- Add a verified-artifact GitHub Actions release workflow using npm trusted publishing.

## 0.1.0 — 2026-12-10

- Add email syntax boundaries, literal `Null` preservation, and lightweight data/validation imports.
- Compare exact old and current library versions in isolated installs, with tarball SHA-256 and registry integrity records.
- Generate the API reference with an isolated TypeDoc toolchain.

- Expand selected regional and boundary cases with source-backed expectations.
- Add a rule catalog, dataset lint, rule-aware reports, and generated rule documentation.
- Expose public ESM and TypeScript APIs and add npm release checks.
- Add a GitHub Pages documentation site and deployment workflow.

- Select country-specific examples with `--region` and optionally include general cases with `--include-global`.

- Established the project, MIT license, and contribution guidelines.
- Expanded the scope beyond phone numbers to dates, names, and other real-world assumptions.
- Defined a case catalog and reproducible comparison methodology.

- Added a zero-production-dependency TypeScript CLI with JSON, NDJSON, file, directory, and stdin inputs.
- Added source-backed phone, date/timezone, and name cases with exact rule sections.
- Added native references, optional library comparisons, report differences, and bounded workers.
- Added CI checks and isolated production-package verification.
