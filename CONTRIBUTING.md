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

Keep changes focused. Keep English as the primary documentation language and maintain the Japanese guides alongside it. Write issue descriptions and code comments in English. Preserve non-English text when it is the actual test input.

Use synthetic or officially reserved examples. Do not include customer data, personal contact details, credentials, or copied datasets without permission. Link sources and record applicable licenses.

Describe what changed and how you checked it. Run `npm test` and `npm run check` for code changes. Documentation-only changes should check links and formatting. Adapters must include a reproducible invocation and integration tests. Run `node scripts/package-smoke.mjs` after building to verify the zero-dependency package.

Do not silently change expectations to make a library pass. Explain the evidence for each expectation change.

The maintainer reviews and merges contributions. Follow the [Code of Conduct](CODE_OF_CONDUCT.md) and [comparison methodology](docs/METHODOLOGY.md).

Country-specific cases should include a `countries` array such as `["JP"]` or `["US", "CA"]`, backed by the cited example or rule. Use `[]` for geographically general cases. Do not infer nationality from a name or script. Record historical rules with their effective dates and distinguish article examples from current official requirements.

## Trunk-based development

`main` is the only long-lived development branch and must remain releasable. Start a small branch from current main, open a focused PR, and merge as soon as its checks pass. Prefer same-day branches; split work that would otherwise accumulate into a large batch. Do not create a permanent develop branch or a parallel release branch.

Every main change goes through a PR and the required `quality gate` and `docs-check` checks. Runtime changes also run Node 22/24 tests; documentation-only changes skip that matrix. Use squash merges and delete the task branch after merge. Do not force-push main or move published tags.

## Release deliberately

Do not bump the package version for each feature, documentation edit, or internal cleanup. Accumulate compatible work on main. A dedicated release PR records the user-facing changes, compatibility impact, chosen version, and validation. Only after that PR merges should a maintainer create the matching `vX.Y.Z` tag.

Documentation and refactoring alone do not normally justify a new npm release. Bug fixes justify a patch when users need them; new public behavior may justify a minor release. Review breaking changes explicitly, especially while the package is at 0.x. Published versions and tags are immutable; never reuse or retarget them. See the [release procedure](docs/RELEASING.md).
