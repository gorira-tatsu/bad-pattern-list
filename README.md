# bad-pattern-list

**Real-world edge cases and reproducible TypeScript library comparisons.**

[![npm version](https://img.shields.io/npm/v/bad-pattern-list)](https://www.npmjs.com/package/bad-pattern-list)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Test and compare](https://github.com/gorira-tatsu/bad-pattern-list/actions/workflows/ci.yml/badge.svg)](https://github.com/gorira-tatsu/bad-pattern-list/actions/workflows/ci.yml)

Names do not always have a family name. A calendar day is not always 24 hours. A phone number's format does not establish ownership.

bad-pattern-list collects those assumptions as executable cases, with the rule, source section, expected behavior, and actual library output. "Bad" describes the assumption, not the person or their data.

![CLI demo: select Japan, pipe name values, and compare phone libraries](docs/assets/cli-demo.gif)

[Demo transcript and regeneration](docs/DEMO.md). Rendered from actual CLI output; playback timing is illustrative.

## Try it

Use Node.js 22 or 24.

```sh
npm install --save-dev bad-pattern-list
npx bpl doctor
npx bpl run --domain name --adapter native-json --format markdown
```

[Documentation](https://gorira-tatsu.github.io/bad-pattern-list/) · [日本語](https://gorira-tatsu.github.io/bad-pattern-list/ja/index.html) · [Rule reference](docs/rules/index.md) · [Version comparisons](docs/comparisons/version-matrix.md)

The collection runs phone, date/timezone, name, email, JSON integer, decimal, corporate-identifier, and CSV cases. The [CLI guide](docs/CLI.md) covers files, stdin, imports, filters, and result comparisons. Install the published package with `npm install --save-dev bad-pattern-list`.

## Import in TypeScript

```ts
import { getCases } from 'bad-pattern-list/data';
import { runCases } from 'bad-pattern-list';

const cases = (await getCases()).filter(c => c.domain === 'date' && c.countries.includes('CA'));
const report = await runCases(cases, { adapters: ['temporal', 'luxon'] });
```

Install the optional comparison packages you select, such as `npm install --save-dev @js-temporal/polyfill luxon`. See the [API guide](docs/API.md) and [integration recipes](docs/INTEGRATIONS.md).

## Pipe data in

```sh
set -o pipefail
curl -fsSL https://raw.githubusercontent.com/gorira-tatsu/bad-pattern-list/main/cases/date.json \
  | npx bpl run - --adapter temporal
```

Or observe raw values before writing expectations:

```sh
printf '%s\n' 'Sora' 'Zoë Example' \
  | npx bpl probe - --domain name --input-format lines
```

`probe` reports observations as unresolved. It does not invent a correct answer.

## Select countries

```sh
npx bpl run --region JP
npx bpl run --region JP,GB --include-global
npx bpl cases --region US --format ndjson
```

`--region` selects documented example jurisdictions. `--include-global` also includes geographically general cases. A name's script never determines a person's nationality. See [geographic coverage and research](docs/evidence/geography.md).

## One package, optional comparisons

The CLI has **zero production dependencies**. Its parser, validation, reporting, and native reference adapters use Node.js.

The development install includes comparison libraries. A packaged production install does not require them. Missing libraries are reported explicitly; they never count as passes. See [adapters](docs/ADAPTERS.md) for optional installation and exact coverage.

Name comparisons test a declared string-preservation policy. They do not claim to recognize every person's name. The built-in date adapter handles ISO-date validation and UTC arithmetic; timezone arithmetic uses an optional comparison library.

<!-- comparison:start -->
## Measured library results

Snapshot: 2026-12-10. 232 curated cases, 754 comparisons. Node.js v24.22.1.

| Package / reference | Version | Domain | Match / checks | Mismatch | Unsupported | SHA-256 prefix |
| --- | --- | --- | ---: | ---: | ---: | --- |
| [csv-parse](https://www.npmjs.com/package/csv-parse/v/7.0.3) | 7.0.3 | csv | 12/12 | 0 | 0 | [7d30727d0962…](docs/comparisons/provenance.md) |
| [papaparse](https://www.npmjs.com/package/papaparse/v/5.7.1) | 5.7.1 | csv | 10/12 | 2 | 0 | [c78b4aa4a792…](docs/comparisons/provenance.md) |
| [native-json-number](https://nodejs.org/) | v24.22.1 | json | 10/16 | 6 | 0 | [0443f59be245…](docs/comparisons/provenance.md) |
| [lossless-json](https://www.npmjs.com/package/lossless-json/v/4.3.4) | 4.3.4 | json | 16/16 | 0 | 0 | [fbd483fdbb24…](docs/comparisons/provenance.md) |
| [native-number](https://nodejs.org/) | v24.22.1 | decimal | 3/18 | 9 | 6 | [0443f59be245…](docs/comparisons/provenance.md) |
| [decimal.js](https://www.npmjs.com/package/decimal.js/v/10.6.0) | 10.6.0 | decimal | 18/18 | 0 | 0 | [433210122e81…](docs/comparisons/provenance.md) |
| [native-identifier](https://nodejs.org/) | v24.22.1 | identifier | 18/18 | 0 | 0 | [0443f59be245…](docs/comparisons/provenance.md) |
| [@credentum/parse-lei](https://www.npmjs.com/package/@credentum/parse-lei/v/0.0.1) | 0.0.1 | identifier | 6/18 | 4 | 8 | [363ddc5b2edf…](docs/comparisons/provenance.md) |
| [native-json](https://nodejs.org/) | v24.22.1 | name | 26/26 | 0 | 0 | [0443f59be245…](docs/comparisons/provenance.md) |
| [native-date](https://nodejs.org/) | v24.22.1 | date | 33/68 | 0 | 35 | [0443f59be245…](docs/comparisons/provenance.md) |
| [libphonenumber-js](https://www.npmjs.com/package/libphonenumber-js/v/1.13.18) | 1.13.18 | phone | 44/44 | 0 | 0 | [858914165156…](docs/comparisons/provenance.md) |
| [awesome-phonenumber](https://www.npmjs.com/package/awesome-phonenumber/v/7.8.0) | 7.8.0 | phone | 44/44 | 0 | 0 | [44df1dfda4b1…](docs/comparisons/provenance.md) |
| [@js-temporal/polyfill](https://www.npmjs.com/package/@js-temporal/polyfill/v/0.5.1) | 0.5.1 | date | 68/68 | 0 | 0 | [c99a4da5678a…](docs/comparisons/provenance.md) |
| [luxon](https://www.npmjs.com/package/luxon/v/3.7.2) | 3.7.2 | date | 68/68 | 0 | 0 | [498078da4725…](docs/comparisons/provenance.md) |
| [dayjs](https://www.npmjs.com/package/dayjs/v/1.11.23) | 1.11.23 | date | 31/68 | 1 | 36 | [7da0ff55ddb6…](docs/comparisons/provenance.md) |
| [date-fns](https://www.npmjs.com/package/date-fns/v/4.4.0) | 4.4.0 | date | 32/68 | 0 | 36 | [eb106d1e9276…](docs/comparisons/provenance.md) |
| [validator](https://www.npmjs.com/package/validator/v/13.15.35) | 13.15.35 | email | 27/30 | 3 | 0 | [f9a6b506bd9e…](docs/comparisons/provenance.md) |
| [zod](https://www.npmjs.com/package/zod/v/4.6.7) | 4.6.7 | email | 19/30 | 11 | 0 | [84efd155bed9…](docs/comparisons/provenance.md) |
| [valibot](https://www.npmjs.com/package/valibot/v/1.6.0) | 1.6.0 | email | 20/30 | 10 | 0 | [711b096a8b1b…](docs/comparisons/provenance.md) |
| [yup](https://www.npmjs.com/package/yup/v/1.7.1) | 1.7.1 | email | 18/30 | 12 | 0 | [296196395b10…](docs/comparisons/provenance.md) |
| [zod](https://www.npmjs.com/package/zod/v/4.6.7) | 4.6.7 | name | 26/26 | 0 | 0 | [84efd155bed9…](docs/comparisons/provenance.md) |
| [valibot](https://www.npmjs.com/package/valibot/v/1.6.0) | 1.6.0 | name | 26/26 | 0 | 0 | [711b096a8b1b…](docs/comparisons/provenance.md) |

[Full SHA-256 values, exact tarballs, confirmed Git tags, and upstream version status](docs/comparisons/provenance.md). npm hashes identify tarball bytes; native hashes identify the executed local Node binary.

Execution errors: 0. Unresolved expectations: 0.

These counts describe this corpus, not overall library accuracy. The name adapters use string schemas to test preservation and nonempty policy, not human-name validity. Email mismatches expose differences between library defaults and the selected ASCII SMTP contract; they are not a universal defect ranking. The native-date adapter does not support non-UTC timezone arithmetic. The phone packages share Google's libphonenumber lineage, so agreement is not independent evidence.

[Every result and its evidence](docs/comparisons/latest.md) · [Raw JSON with versions and hashes](docs/comparisons/latest.json) · [Adapter settings](docs/ADAPTERS.md)

Regenerate after `npm ci && npm run build` with `node scripts/update-results.mjs`. This command refreshes artifact provenance from npm/Git when the report changes. Review changed expectations separately; it only publishes observations.
<!-- comparison:end -->

## Evidence, then expectations

Every asserted case links to a specific source section and explains how it supports the expectation.

- [Phone rules and policies](docs/evidence/phone.md)
- [Date and timezone rules](docs/evidence/date.md)
- [Name preservation and Unicode](docs/evidence/name.md)
- [Email syntax and octet limits](docs/evidence/email.md)

Sources distinguish standards, official data, guidance, and project policy. A display convention is not presented as a universal standard.

Reports include exact library versions, settings, input context, expected and observed values, and runtime metadata. [Methodology](docs/METHODOLOGY.md) explains the result states. There is no universal accuracy ranking.

## Rules and lint

Each case links to a documented rule with its scope, sources, and exceptions.

```sh
npx bpl lint --strict
npx bpl rules
```

[Rule catalog](docs/rules/index.md) · [Lint reference](docs/LINT.md). Lint checks case quality and rule links; it does not analyze your application source code.

## Test coverage

[Browse every test and country](docs/TESTS.md), including expected results, source links, and boundary cases. The inventory separates executable cases from runner and packaging checks.

## Scope and contributions

The [catalog](docs/CATALOG.md) separates executable contracts from research. JSON integers, decimal arithmetic, corporate checksums, and CSV tables now have cases; address validation, tax rules, units, filesystems, and stateful scenarios remain research topics.

[Suggest a case](https://github.com/gorira-tatsu/bad-pattern-list/issues/new?template=case.yml), [propose a library](https://github.com/gorira-tatsu/bad-pattern-list/issues/new?template=library.yml), or read [CONTRIBUTING.md](CONTRIBUTING.md). The [plan](PLAN.md) tracks the next work.

Related projects include [awesome-falsehood](https://github.com/kdeldycke/awesome-falsehood), [Big List of Naughty Strings](https://github.com/minimaxir/big-list-of-naughty-strings), and [fast-check](https://github.com/dubzzz/fast-check).

## Community and license

Follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report vulnerabilities through the [security policy](SECURITY.md).

Original code and original cases use the [MIT license](LICENSE). External material retains its own license and attribution.

## Cite or contribute

Use [CITATION.cff](CITATION.cff) when citing this project; include the exact package version and relevant rule IDs when discussing a result. [Suggest a sourced case](https://github.com/gorira-tatsu/bad-pattern-list/issues/new?template=case.yml), [report a problem](https://github.com/gorira-tatsu/bad-pattern-list/issues), or read the [contribution guide](CONTRIBUTING.md).
