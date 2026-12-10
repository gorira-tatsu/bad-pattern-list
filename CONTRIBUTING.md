# Contributing

Contributions can be a documented edge case, a correction, a library adapter, or clearer documentation. You do not need to write code to suggest a case.

## Suggest a case

Use the case issue form. Include:

1. The mistaken assumption.
2. A minimal synthetic input or scenario.
3. The operation and context: country, locale, timezone, units, or application policy.
4. The expected behavior, source URL, exact section, and rule that supports it. Label project policy separately from a standard.
5. Any observed output, with the exact library version and settings.

If the expectation is disputed, say so. A surprising input is not automatically invalid.

## Propose a library

Use the library issue form. Link its repository, license, supported operations, and TypeScript usage. Explain which cases are comparable. Shared engines and datasets must be disclosed.

## Open a pull request

Keep changes focused. Write documentation, issue descriptions, code comments, and reports in English. Preserve non-English text when it is the actual test input.

Use synthetic or officially reserved examples. Do not include customer data, personal contact details, credentials, or copied datasets without permission. Link sources and record applicable licenses.

Describe what changed and how you checked it. Run `npm test` and `npm run check` for code changes. Documentation-only changes should check links and formatting. Adapters must include a reproducible invocation and integration tests. Run `node scripts/package-smoke.mjs` after building to verify the zero-dependency package.

Do not silently change expectations to make a library pass. Explain the evidence for each expectation change.

The maintainer reviews and merges contributions. Follow the [Code of Conduct](CODE_OF_CONDUCT.md) and [comparison methodology](docs/METHODOLOGY.md).

Country-specific cases should include a `countries` array such as `["JP"]` or `["US", "CA"]`, backed by the cited example or rule. Use `[]` for geographically general cases. Do not infer nationality from a name or script. Record historical rules with their effective dates and distinguish article examples from current official requirements.
