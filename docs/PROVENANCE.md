# Versions, links, and artifact hashes

A version label is not a complete artifact identity. The [package records](comparisons/provenance.md) pair each tested npm version with its package link, source repository, observed source commit and tag, download URL, and full SHA-256.

## What is hashed

`artifact.sha256` hashes the exact bytes downloaded from the version's npm tarball URL. It is a `.tgz` file hash, not a Git commit hash, source-directory hash, or hash of a local extracted installation. Native Node.js reference adapters are not npm packages. When the runner captures `environment.executableSha256`, the snapshot reports that hash as the executed local Node binary. It is not an official Node distribution archive checksum. An old report that did not capture its Node executable bytes has no retrospective executable hash.

The source report has a separate byte-level SHA-256. This binds the provenance snapshot to one report. Case, rule, build, and lock hashes remain separate fields with their own definitions. The reference-lock byte hash in this snapshot is not the runner's JSON-string-encoded lock hash; `matchesReportLockHash` compares using the runner's encoding explicitly.

Before recording a tarball hash, the updater verifies npm's `dist.integrity` against those downloaded bytes. When the current shrinkwrap contains the same exact version, it verifies that integrity independently too. An integrity mismatch stops generation. This checks byte consistency, not publisher identity, signatures, or supply-chain trust. npm's [lockfile documentation](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) defines integrity as the artifact's Subresource Integrity value.

## Tags and current versions

Git tags are read from the source repository with `git ls-remote`. The updater searches the actual tag inventory for exact version-shaped names. It never turns a version into a supposedly existing tag link without checking. A found tag records its resolved commit and whether that commit matches npm's `gitHead`. Missing tags, inaccessible repositories, and mismatched commits remain explicit limitations.

The `latest` npm dist-tag is a dated observation. It can move and is not proof of compatibility, completeness, or active maintenance. `latestIsTestedVersion` is true only when the tag equals the exact version recorded in the measured report. Other versions need a separate comparison run. Metadata comes from npm's documented [full package metadata endpoint](https://github.com/npm/registry/blob/main/docs/responses/package-metadata.md).

Installed library versions come from the comparison report, not from the current package manifest. A report can deliberately test a version different from the reference lock. The updater records that difference instead of silently substituting the locked version.

## Update the records

After capturing the intended comparison report, run:

```sh
node scripts/update-provenance.mjs docs/comparisons/latest.json
```

The command writes `docs/comparisons/provenance.json` and `provenance.md`. It uses Node.js built-ins plus Git, adds no package dependency, makes no installation changes, and publishes nothing externally. npm downloads use HTTPS, a 30-second timeout, and a 64 MiB response limit. Git tag lookup has a 20-second timeout and an 8 MiB output limit.

Regenerate provenance after updating the measured report. A newer registry snapshot cannot establish what a previous unrecorded installation contained. For stronger reproducibility, capture artifact checks during the installation that performs the comparison and retain the corresponding lockfile and report together.

## Try another version without replacing the baseline

```sh
npm run build
node scripts/compare-version.mjs luxon 3.7.2 results/luxon-3.7.2.json
node scripts/update-provenance.mjs results/luxon-3.7.2.json
```

The version experiment installs a packed copy of this project and one exact comparison library into a temporary directory. It disables dependency lifecycle scripts, runs that adapter's domain, records the resolved version and installation lock, and removes the temporary installation. It does not alter the project's dependencies or reviewed baseline. Use an existing destination directory. The provenance command replaces the published provenance snapshot, so use it only when promoting the intended report.

An observed mismatch is a comparison result, not an automatic verdict that the library is defective. Check its declared contract and adapter settings before judging compatibility.
