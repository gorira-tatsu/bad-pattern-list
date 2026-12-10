# CLI guide

Requires Node.js 22 or 24. Run `npm ci && npm run build` from a clone. Examples use `node dist/cli.js`; `npm link` optionally installs the local `bpl` and `bad-pattern-list` commands. The package is also published on npm. The site tracks `main`, so new cases and adapters can appear here before the next npm release. Use a clone to reproduce the current site snapshot.

## Check your setup

```sh
node dist/cli.js doctor
node dist/cli.js doctor --adapter native-json,zod --strict
node dist/cli.js doctor --format markdown
node dist/cli.js run --domain name --adapter native-json
```

`doctor` inspects the runtime and installed package versions without running comparisons or installing anything. Missing optional packages include an exact `npm install --save-dev --save-exact` command based on the reference shrinkwrap. Only install the packages you intend to compare. Availability does not prove compatible behavior; use `run` afterward. `--strict` exits 1 when a selected adapter is missing. Native adapters need no extra package.

## Agent-friendly diagnostics

Add `--error-format json` to any command for diagnostic codes, messages, and suggested next steps on stderr. stdout still contains only the requested result. Without this option, usage errors retain the legacy `{ "error": "message" }` shape.

```sh
node dist/cli.js run --adapter zdo --error-format json
# stderr: {"code":"BPL_UNKNOWN_ADAPTER","message":"Unknown adapter: zdo","suggestions":[...]}
node dist/cli.js run --adapter zod --case name.mononym --error-format json
```

Codes currently include `BPL_UNKNOWN_COMMAND`, `BPL_UNKNOWN_ADAPTER`, `BPL_INVALID_OPTION`, `BPL_FILE_NOT_FOUND`, `BPL_INVALID_JSON`, and `BPL_INVALID_INPUT`. A missing optional package emits `BPL_MISSING_PACKAGE` with install commands while preserving the report's `unsupported` result and existing exit policy. Suggestions are text for the caller to review, never commands executed automatically.

For automation, use JSON output, check the process exit code, and inspect each result state. A successfully completed observation can still contain mismatches, unsupported operations, or unresolved expectations; use `--strict` when those should fail your pipeline.

## Run the collection

```sh
node dist/cli.js run --output results/current.json
node dist/cli.js run --format markdown --output results/current.md
node dist/cli.js run --domain date --adapter temporal,luxon
node dist/cli.js run --case date.spring-day --adapter temporal,luxon --strict
node dist/cli.js list
```

Default selection runs native adapters and installed comparison adapters for each domain. If a domain has no available implementation, missing comparison adapters produce `unsupported` rows instead of an empty success. Explicitly selecting a missing adapter or another domain also records `unsupported`.

## Select country-specific cases

```sh
node dist/cli.js run --region JP
node dist/cli.js run --region US,AU --domain date --adapter temporal,luxon
node dist/cli.js run --region JP --include-global
node dist/cli.js cases --region GB --format ndjson | node dist/cli.js run - --input-format ndjson
```

Cases carry a `countries` array of uppercase two-letter jurisdiction codes. Multiple codes are allowed. Omitted or empty arrays mean geographically general cases. The codes describe the example and its evidence, not a person's nationality or exclusive applicability. Code syntax is validated; this is not a complete ISO country registry.

`--region` selects any of its comma-separated codes. General cases are included only with `--include-global`, which requires `--region`. Other filters intersect this selection. An empty selection exits 2 rather than claiming a passing run. `--country` remains the phone parser context for `probe`; it does not filter cases. See [coverage and evidence](evidence/geography.md).

## Pipe cases from curl

The CLI does not fetch URLs itself. Use your normal HTTP tooling. These examples require Bash or another shell with `pipefail`.

```sh
set -o pipefail
curl -fsSL https://raw.githubusercontent.com/gorira-tatsu/bad-pattern-list/main/cases/date.json \
  | node dist/cli.js run - --adapter temporal --format markdown
```

Pin the URL to a commit instead of `main` for repeatable remote inputs. Empty responses, invalid JSON, and schema failures exit with an error. `curl -f` rejects HTTP errors; `pipefail` preserves upstream failures.

## Observe raw values

`probe` does not require a case definition. It records observations with `unresolved` expectations; it cannot determine correctness without a declared contract.

```sh
printf '%s\n' 'Sora' 'Zoë Example' '  Ari  ' \
  | node dist/cli.js probe - --domain name --input-format lines

printf '%s\n' '["2024-02-29","2023-02-29"]' \
  | node dist/cli.js probe - --domain date

printf '%s\n' '["+442079460018","020 7946 0018"]' \
  | node dist/cli.js probe - --domain phone --country GB

printf '%s\n' '"2024-03-09T12:00:00"' \
  | node dist/cli.js probe - --domain date \
      --operation calendar-day-hours --time-zone America/New_York --adapter temporal,luxon
```

For an API returning `{"items":[{"name":"..."}]}`, extract strings before probing:

```sh
set -o pipefail
curl -fsSL "$API_URL" | jq -c '.items[].name' \
  | node dist/cli.js probe - --domain name --input-format ndjson
```

Probe inputs are marked as imported with unreviewed reuse terms. They are not automatically added to the collection. Results contain the submitted inputs; do not publish private API responses.

## Input formats

| Format | Accepted data |
| --- | --- |
| `json` (default) | One case or an array of cases; for probe, one string or an array of strings |
| `ndjson` | One JSON case per line; for probe, one JSON string per line |
| `lines` | Probe only: literal strings, one per line |

Raw-line mode skips empty lines and preserves spaces. Use JSON strings to test empty strings or embedded newlines. The input format is explicit to avoid guessing incorrectly.

A directory is read non-recursively in filename order, including `.json` and `.ndjson` files. All files are validated before execution. Input is limited to 5 MiB, 1,000 cases, and 16,384 UTF-16 code units per input string.

## Add and import cases

```sh
node dist/cli.js template --domain name --output draft.json
# Edit draft.json: give it a stable ID, rationale, sources, and expectation.
node dist/cli.js validate draft.json
node dist/cli.js import draft.json --into local-cases
node dist/cli.js run local-cases --adapter zod,valibot

node dist/cli.js cases --domain date --format ndjson \
  | node dist/cli.js validate - --input-format ndjson

node dist/cli.js cases --domain name \
  | node dist/cli.js import - --into copied-cases
```

Import refuses existing IDs and validates the entire batch first. Files are created exclusively; if a write fails, files created by that import are rolled back. Do not run concurrent imports into the same directory.

Export the editor JSON Schema with `node dist/cli.js schema`. The runtime also validates operation-specific expected types, duplicate IDs, and source requirements. Each source must include `kind`, `section`, `url`, `accessed`, and `note`. Use the rule section and explain how it determines the expected value.

## Operations

| Domain | Operation | Output |
| --- | --- | --- |
| phone | `validate` | Numbering-pattern validity; not ownership or reachability |
| phone | `e164` | Parsed E.164 text, or null if no output is exposed |
| phone | `national` | Library's national display, or null |
| date | `validate-date` | Whether the input is an existing ISO YYYY-MM-DD date |
| date | `calendar-day-hours` | Elapsed hours when adding one local calendar day |
| date | `elapsed-day-hours` | Elapsed hours when adding 24 hours |
| name | `preserve` | Original string after the selected string schema parses it |
| name | `nonempty` | Whether the string has at least one code unit; whitespace is not trimmed |

Date arithmetic expects a local ISO datetime and an explicit timezone. Avoid ambiguous starting times when comparing default disambiguation behavior. Phone extraction policies differ and are recorded in adapter settings. Name adapters are generic string schemas, not global name validators.

## Reports and changes

```sh
node dist/cli.js run --output results/before.json
# Change a dependency or case, reinstall/build, then run again.
node dist/cli.js run --output results/after.json
node dist/cli.js diff results/before.json results/after.json
node dist/cli.js diff results/before.json results/after.json --strict
node dist/cli.js run --format ndjson > results/rows.ndjson
```

JSON reports include complete cases, settings, package versions, runtime/ICU/timezone versions, source revision, executable-code hash, lock hash, dataset hash, counts, expected values, and actual outputs.

NDJSON begins with a metadata record followed by result records. Reports are produced after the bounded run completes; this is not an unbounded streaming engine.

Diff ignores timestamps and durations. It reports additions, removals, changed cases, changed outcomes, and changes in adapters, environment, lockfile, or executable code. A changed case is not automatically a library regression.

## Exit codes

- **0:** completed successfully; normal observation mode allows mismatches, unresolved results, and unsupported cases.
- **1:** `--strict` found a non-match, or strict diff found a change.
- **2:** invalid input/options, I/O failure, or an execution error.

stdout contains only the requested result. Diagnostics are JSON on stderr. Use `npm run --silent bpl -- ...` if invoking through npm in a pipeline.

## Execution limits

Each case/adapter pair runs in a fresh worker. The default concurrency is the smaller of 4 and Node's available parallelism. Use `--jobs 1` for sequential execution or `--jobs N` (1–16) to set a limit. Result order stays the same regardless of completion order.

Each dispatched worker has a default 3-second timeout, a 128 MiB old-generation heap limit, a 32 MiB young-generation heap limit, and a 64 KiB captured stdout/stderr limit. Queue time is not charged to the timeout. Override time with `--timeout-ms` (1–60,000). More jobs require more memory; lower `--jobs` on constrained hosts. See the [performance method and measurements](PERFORMANCE.md).

Worker heap limits do not bound every native allocation. Workers are not an operating-system security sandbox. Only bundled, trusted adapters run; no user-supplied JavaScript is evaluated. Use a container or other OS isolation for untrusted code. The current adapters make no network requests.

## Install only what you compare

The CLI package has no production dependencies. A developer clone uses `npm ci` to install the compiler and all comparison libraries for the full test suite. A production tarball install omits them:

```sh
# In the developer clone, after npm ci and npm run build:
npm pack
# In a separate consumer project:
npm install --omit=dev /absolute/path/bad-pattern-list-0.1.0.tgz
npx --no-install bpl probe - --domain name --adapter native-json
```

The last command reads a JSON string from stdin. Add a comparison library beside the installed package when needed, for example `npm install libphonenumber-js@1.13.18`. Re-run the CLI to detect it. Reports record the resolved version and whether it matches the reference shrinkwrap. A deliberately different version is allowed and is labeled.

No phone-number parser is reimplemented in the core. `native-date` performs arithmetic only for `UTC` and `Etc/UTC`; select Temporal or Luxon for other timezones. A missing dependency or unsupported operation never counts as a match.

## Rules and dataset lint

```sh
node dist/cli.js rules
node dist/cli.js lint --strict
node dist/cli.js lint local-cases --rules local-rules.json --format markdown
node dist/cli.js run local-cases --rules local-rules.json
```

See [the lint reference](LINT.md) for findings and exit codes. Linked rules are included in reports with a catalog hash, and report diffs flag changed rules. The catalog does not execute arbitrary expressions. Existing unlinked inputs can still run, while strict lint requires reviewed rule links.

## Country-only rules and lint

```sh
node dist/cli.js run --region CA
node dist/cli.js rules --region CA
node dist/cli.js lint --region CA --strict
node dist/cli.js rules --region CA --include-global
```

Without `--include-global`, a country filter selects only explicitly tagged examples or rules whose scope names that country. It does not infer unlisted national rules. `--include-global` adds general entries, including general email and string contracts. Comma-separated codes use OR; other case filters intersect the selection. Region labels are not proof of full national coverage or legal applicability.

## Compare exact values and CSV

These examples use a clone of `main` after `npm ci && npm run build`. The published npm release can have fewer adapters.

```sh
node dist/cli.js run --domain json --adapter native-json-number,lossless-json
node dist/cli.js run --domain decimal --adapter native-number,decimal-js
node dist/cli.js run --domain identifier --region JP
node dist/cli.js run --domain csv --adapter csv-parse,papaparse
printf '%s\n' '9007199254740993' | node dist/cli.js probe - --domain json --input-format lines --adapter lossless-json
node dist/cli.js template --domain decimal > decimal-case.json
```

Keep numeric case `input`, decimal `context.operand`, and expected decimal results as JSON strings. An unquoted large JSON number can lose digits before the comparison starts. `probe` records observations with unresolved expectations. For decimal rounding, edit the template to use `operation: "decimal-round"` and `context: {"decimalPlaces": 2, "rounding": "half-even"}`. Choose `half-up`, `half-even`, or `down` explicitly. Run a case file with `bpl run decimal-case.json`; review its evidence before importing it.

CSV input is the full CSV text, not one case per CSV record. For multiline CSV, pass a JSON case file or a JSON string to `probe --domain csv`. Output is a JSON-encoded table of strings inside `outcome.value`. Parse that string to inspect rows; no field type inference is enabled.

A linked case can pin `ruleRevision: "1"`. `bpl lint --strict` rejects missing revision pins for versioned rules and detects mismatches. Standard editions and retrieved document hashes belong in `sources[].edition` and `sources[].contentSha256`; they are independent of the compared npm package version.
