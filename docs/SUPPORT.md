# Support and compatibility

## Ask a question or report a problem

Use [GitHub issues](https://github.com/gorira-tatsu/bad-pattern-list/issues). Include the CLI command, Node version, adapter versions from `bpl doctor`, case and rule IDs, and the smallest synthetic input that reproduces the issue. Do not include personal data or credentials. Report security issues using [SECURITY.md](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/SECURITY.md).

## Compatibility policy

The tested runtime matrix is Node.js 22 and 24 with ESM imports. The pure validation entry avoids Node runtime imports; loading bundled files and running workers require Node. Other runtimes are not currently part of the supported test matrix.

Versions are pinned for reproducible comparisons. A newer dependency is not automatically treated as correct, and a changed result never automatically replaces a reviewed expectation. See the [multiple-version matrix](comparisons/version-matrix.md) for the exact releases tested.

This project is at version 0.x. Treat case IDs, rule IDs and output shapes as versioned inputs to your own tests; pin the package and review the changelog on upgrades. There is no promise to support every historical library version.

## Important project documents

- [Quickstart](getting-started.md): install and run your first comparison.
- [Rule explanations](rules/index.md): scope, counterexamples and implementation guidance.
- [Methodology](METHODOLOGY.md): comparison contracts and evidence standards.
- [Maintainer release procedure](../RELEASING.md): repository-only publication and recovery instructions.
- [Contribution guide](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/CONTRIBUTING.md), [code of conduct](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/CODE_OF_CONDUCT.md), and [changelog](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/CHANGELOG.md).

Prefer the official design guidance linked by a rule when integrating it. For example, W3C's internationalization guidance informs name handling; it does not turn one string schema into a universal human-name validator.
