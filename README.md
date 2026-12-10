# bad-pattern-list

**Real-world edge cases and reproducible TypeScript library comparisons.**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Test and compare](https://github.com/gorira-tatsu/bad-pattern-list/actions/workflows/ci.yml/badge.svg)](https://github.com/gorira-tatsu/bad-pattern-list/actions/workflows/ci.yml)

Names do not always have a family name. A calendar day is not always 24 hours. A phone number's format does not establish ownership.

bad-pattern-list collects those assumptions as executable cases, with the rule, source section, expected behavior, and actual library output. "Bad" describes the assumption, not the person or their data.

## Try it

Use Node.js 22 or 24.

```sh
git clone https://github.com/gorira-tatsu/bad-pattern-list.git
cd bad-pattern-list
npm ci
npm run build
node dist/cli.js run --format markdown
```

The collection currently runs phone, date/timezone, and name cases. The [CLI guide](docs/CLI.md) covers files, stdin, imports, filters, and result comparisons. There is no npm registry release yet.

## Pipe data in

```sh
set -o pipefail
curl -fsSL https://raw.githubusercontent.com/gorira-tatsu/bad-pattern-list/main/cases/date.json \
  | node dist/cli.js run - --adapter temporal
```

Or observe raw values before writing expectations:

```sh
printf '%s\n' 'Sora' 'Zoë Example' \
  | node dist/cli.js probe - --domain name --input-format lines
```

`probe` reports observations as unresolved. It does not invent a correct answer.

## Select countries

```sh
node dist/cli.js run --region JP
node dist/cli.js run --region JP,GB --include-global
node dist/cli.js cases --region US --format ndjson
```

`--region` selects documented example jurisdictions. `--include-global` also includes geographically general cases. A name's script never determines a person's nationality. See [geographic coverage and research](docs/evidence/geography.md).

## One package, optional comparisons

The CLI has **zero production dependencies**. Its parser, validation, reporting, and native reference adapters use Node.js.

The development install includes comparison libraries. A packaged production install does not require them. Missing libraries are reported explicitly; they never count as passes. See [adapters](docs/ADAPTERS.md) for optional installation and exact coverage.

Name comparisons test a declared string-preservation policy. They do not claim to recognize every person's name. The built-in date adapter handles ISO-date validation and UTC arithmetic; timezone arithmetic uses an optional comparison library.

## Evidence, then expectations

Every asserted case links to a specific source section and explains how it supports the expectation.

- [Phone rules and policies](docs/evidence/phone.md)
- [Date and timezone rules](docs/evidence/date.md)
- [Name preservation and Unicode](docs/evidence/name.md)

Sources distinguish standards, official data, guidance, and project policy. A display convention is not presented as a universal standard.

Reports include exact library versions, settings, input context, expected and observed values, and runtime metadata. [Methodology](docs/METHODOLOGY.md) explains the result states. There is no universal accuracy ranking.

## Scope and contributions

The [catalog](docs/CATALOG.md) includes addresses, email, money, Unicode, JSON, CSV, URLs, units, filesystems, and stateful scenarios. These are a collection backlog, not claimed implementation coverage.

[Suggest a case](https://github.com/gorira-tatsu/bad-pattern-list/issues/new?template=case.yml), [propose a library](https://github.com/gorira-tatsu/bad-pattern-list/issues/new?template=library.yml), or read [CONTRIBUTING.md](CONTRIBUTING.md). The [plan](PLAN.md) tracks the next work.

Related projects include [awesome-falsehood](https://github.com/kdeldycke/awesome-falsehood), [Big List of Naughty Strings](https://github.com/minimaxir/big-list-of-naughty-strings), and [fast-check](https://github.com/dubzzz/fast-check).

## Community and license

Follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report vulnerabilities through the [security policy](SECURITY.md).

Original code and original cases use the [MIT license](LICENSE). External material retains its own license and attribution.
