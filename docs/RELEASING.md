# Preparing an npm release

The package is prepared for local installation. It is not published to the npm registry. The current name returned no public registry entry on 2026-12-10; that check does not reserve it or guarantee publication rights.

## Release checks

1. Confirm the package name and version in `package.json`. Keep the repository name unless a rename is deliberately chosen.
2. Run `npm ci`.
3. Run `npm run prepublishOnly`. This checks types, formatting, integration tests, strict case lint, and an isolated tarball installation with ESM and TypeScript imports.
4. Run `npm pack --dry-run` and inspect the file list. The public package includes compiled code, declarations, cases, rules, schemas and documentation. Published comparison snapshots are included; local `report/`, `results/`, documentation build tools, and working files are excluded.
5. Regenerate the rule documentation and test inventory. Capture a reviewed comparison report from the intended source revision and document changed outcomes. Refresh exact package links, tags, and SHA-256 with the provenance updater.
6. Review the changelog and source/provenance fields. Keep generated performance or correctness claims tied to the actual recorded run.

`prepublishOnly` is a local guard, not a publishing workflow. Publishing is a separate maintainer action after the final name, version and npm account are chosen. Follow the current [npm publish documentation](https://docs.npmjs.com/cli/v11/commands/npm-publish/) for authentication and registry behavior. No publish token is stored in this repository, and merging a pull request does not publish a package.

## Compatibility

The API targets Node.js ESM on Node.js 22 and 24. Declaration files are included and tested without requiring consumers to install this project's development dependencies. Comparison libraries remain optional. The package itself has zero production dependencies.

`getCases()` includes all bundled files. Direct JSON subpaths expose only a named file, which is useful for consumers that deliberately pin a subset. Rule IDs are stable references. A change to an assertion's meaning or scope needs review and explicit release notes; never silently rewrite a historical expectation just to make an updated library pass.

The command is `bpl`, while the import specifier is `'bad-pattern-list'`. Hyphens in the quoted specifier are valid. Naming can be reconsidered before the first registry release without changing today's local import usability.
