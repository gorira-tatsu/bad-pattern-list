# Release to npm

Releases use the `npm release` GitHub Actions workflow. A normal merge does not publish a package. Use its default dry run to inspect a candidate, then publish from main or push a version tag after review.

## Configure trusted publishing once

The package owner must configure this exact relationship in npm:

| Field | Value |
| --- | --- |
| Provider | GitHub Actions |
| Owner | `gorira-tatsu` |
| Repository | `bad-pattern-list` |
| Workflow filename | `release.yml` |
| Environment | `npm-release` |
| Allowed action | Direct `npm publish` |

The workflow grants `id-token: write` only to its publishing job. It uses GitHub-hosted runners and npm 11.19.1. There is no long-lived npm token. npm does not validate a trusted-publisher configuration when it is saved; the first real publish verifies the relationship. See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) and the [npm trust command](https://docs.npmjs.com/cli/v11/commands/npm-trust/).

A maintainer with an authenticated npm CLI can configure it with:

```sh
npm trust github bad-pattern-list \
  --repo gorira-tatsu/bad-pattern-list \
  --file release.yml --env npm-release --allow-publish
npm trust list bad-pattern-list
```

npm may request account authentication. The workflow must exist on GitHub before the relationship is used.

## Prepare a version

1. Update the version in `package.json` and `npm-shrinkwrap.json`, plus the changelog. Keep production dependencies empty.
2. Review changed expectations and regenerate rule documentation. Do not change a historical expectation merely to make a new dependency pass.
3. Merge the reviewed change into main.
4. Run the release workflow with **publish unchecked**. Inspect its `npm-release-candidate` artifact and test results.

The workflow tests Node.js 22 and 24, runs formatting and strict case lint, and installs the actual packed artifact into a separate project. It checks ESM/TypeScript imports, the CLI, optional package behavior and zero production dependencies. The compiled build is packed once; a later publishing job verifies its SHA-256 and publishes those same bytes.

## Publish

Choose one route:

- Run the workflow from **main** with **publish checked**.
- Push a tag matching the package version, such as `v0.2.0`, at a reviewed commit on main.

```sh
git switch main
git pull --ff-only
git tag v0.2.0
git push origin v0.2.0
```

Replace `0.2.0` with the actual new version. The workflow rejects mismatched tags, commits outside main's history, manual publication from another branch, and versions already present in npm. Publication uses `latest`; this initial workflow accepts stable `x.y.z` releases only. Prerelease channels need an explicit policy before enabling them.

After publication, verify `npm view bad-pattern-list@VERSION version dist.integrity` and install that exact version in a clean consumer. npm registry propagation may take time. A successful dry run does not mean a version is published.

## Failures and compatibility

Never delete or reuse an already-published version to fix a mistake. First inspect the registry; fix the issue and publish a new version. If the version is still absent and the failure was authentication or a transient network error, fix that cause and rerun the failed workflow.

The package targets Node.js ESM on Node.js 22 and 24. Comparison libraries remain optional. Consumers can use `bad-pattern-list/data` or `bad-pattern-list/validation` without loading the execution runner. Rule IDs are stable references; meaningful changes to assertions or scope require explicit release notes.

[Contribution policy](CONTRIBUTING.md) · [Package API](docs/API.md)

## Release cadence and tags

Main receives small, short-lived pull requests continuously. Ordinary feature, docs and refactoring PRs do not bump the package version. Collect meaningful user-facing changes in a dedicated release PR, explain why a release is needed, and choose the version deliberately. A docs-only edit or internal cleanup normally stays on main until the next justified release.

Create `vX.Y.Z` only after that release PR is merged and its checks pass. Tags identify a specific immutable main commit: do not move, delete or reuse a published release tag. There is no long-lived develop branch or release branch. The publication workflow verifies tag/version agreement, main ancestry and that npm does not already have that version.
