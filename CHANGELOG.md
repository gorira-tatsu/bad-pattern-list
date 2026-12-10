# Changelog

Notable changes and release compatibility notes.

## 0.3.0 — 2026-12-10

- Add JSON integer precision, decimal arithmetic and rounding, LEI/Japanese corporate-number checksums, and CSV string-table cases with English/Japanese rule explanations.
- Compare lossless-json, decimal.js, parse-lei, csv-parse and Papa Parse, plus Valibot/Yup email policies. Publish 33 isolated adapter/version comparisons with artifact provenance.
- Expand the corpus to 232 cases and 44 rules, including quoted email controls and boundary inputs. Mismatches remain visible rather than being normalized away.
- Track rule revisions separately from source editions/hashes and library versions. Case lint rejects mismatched revision pins; CI detects contract changes without revision increments.
- Extend CLI templates and probes for the new domains. Keep numeric inputs and exact results as strings.
- Credit Tatsuhiko Akiyama in the citation metadata.

Compatibility: Node.js 22/24 ESM support and zero production dependencies remain unchanged. Optional comparison libraries must be installed separately. Older external cases without revision fields still load, but strict lint warns when they reference a versioned rule without `ruleRevision`. Bundled case/rule hashes changed when revision metadata was added; the previously published case outcomes remain unchanged. Consumers with exhaustive domain or operation switches should handle the new values.

This minor release collects the additive work since 0.2.0. It does not claim registry status from checksums, tax correctness from decimal arithmetic, or overall library accuracy from this corpus.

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
