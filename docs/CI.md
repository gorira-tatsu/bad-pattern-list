# CI and releases

Pull requests check the changed code and documentation before merge. Publishing is a separate workflow so a documentation edit or dependency update cannot accidentally create an npm release.

| Workflow | Purpose | Output |
| --- | --- | --- |
| Test and compare | Node.js 22/24 tests, strict case lint, package installation | Comparison reports |
| Version compatibility | Isolated installs of configured library versions | Reports, installation locks and artifact hashes |
| Documentation | Jekyll, TypeDoc and local-link validation | GitHub Pages on main |
| npm release | Verify a candidate, then optionally publish it | Tested tarball and SHA-256 |

## Try the release pipeline without publishing

Open [npm release in Actions](https://github.com/gorira-tatsu/bad-pattern-list/actions/workflows/release.yml), select **Run workflow**, and leave **publish** unchecked. Both supported Node.js versions run the tests. The Node.js 24 job packs the compiled code once, installs that exact tarball into a temporary consumer and verifies its imports and CLI. Download `npm-release-candidate` to inspect the tarball, package listing and `SHA256SUMS`.

A dry run checks the artifact but does not prove npm authentication. A real publish uses the configured trusted relationship described in [release instructions](RELEASING.md).

## Keep the loop short

The runner limits concurrency and retains worker isolation. Normal CI caches package downloads; release verification uses clean installs without a restored cache. The release job publishes the artifact already tested, without rebuilding it or rerunning lifecycle scripts. Only the publish job receives OIDC permission. No npm token is stored in the repository.

The full comparison matrix records differences; it does not silently accept them as a new regression baseline. Update expectations only after reviewing the applicable rule and its evidence.

## If a job fails

Read the failing step before rerunning. A changed case result needs review; retrying does not resolve it. A failed install or network request can be retried. If publication completed but the job failed afterward, first check `npm view bad-pattern-list@VERSION version` before doing anything else. Published versions cannot be reused.

See [performance measurements](PERFORMANCE.md), [release instructions](RELEASING.md), and [contributing](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/CONTRIBUTING.md).

## Trunk and release policy

Main is protected by PRs and the stable `quality gate` and `docs-check` checks. Runtime tests are selected from changed paths, so a docs-only PR still reports an explicit successful gate without running the Node matrix. Task branches are deleted after merge. Keep PRs small and integrate frequently instead of accumulating work on a long-lived branch.

Merging is not publishing. Ordinary changes keep the current package version. A separate release PR explains the need for a new version before an immutable tag triggers publication. [Contribution and release policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/CONTRIBUTING.md).
