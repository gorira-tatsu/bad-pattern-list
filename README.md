# bad-pattern-list

**Real-world edge cases. Reproducible tests. Honest library comparisons.**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Status: planning](https://img.shields.io/badge/status-planning-orange.svg)](PLAN.md)

A growing collection of assumptions that break software, with test cases for TypeScript and JavaScript libraries.

Names do not always have a first and last part. A day is not always 24 hours. A valid phone number does not prove ownership. This project turns those surprises into documented cases and reproducible comparisons.

“Bad” describes the assumption, not the person or their data.

## What you will find

- **Cases:** inputs, expected behavior, context, and sources.
- **Adapters:** small integrations that exercise real library APIs.
- **Reports:** actual outputs, versions, settings, and explicit coverage gaps.

**Status:** project foundation and planning only. No runner, npm package, or measured library results exist yet. Phone numbers, dates/time zones, and personal names are all in the first milestone.

## Scope

| Area | Examples |
| --- | --- |
| People and contact details | Names, addresses, phone numbers, email addresses |
| Dates and calendars | Time zones, daylight saving, leap days, holidays, recurring schedules |
| Numbers and money | Precision, large integers, currencies, rounding, units |
| Text and interchange | Unicode, localization, JSON, CSV, URLs, identifiers |
| Systems and state | Retries, duplicates, ordering, concurrency, filesystem behavior |

The scope is open-ended. Each addition needs a concrete assumption and a reproducible check. See the [case catalog](docs/CATALOG.md) for the collection backlog.

## Get involved

[Suggest a case](https://github.com/gorira-tatsu/bad-pattern-list/issues/new?template=case.yml), [propose a library](https://github.com/gorira-tatsu/bad-pattern-list/issues/new?template=library.yml), or help turn a documented surprise into a test.

Start with [CONTRIBUTING.md](CONTRIBUTING.md). The [plan](PLAN.md) describes the first implementation; the [methodology](docs/METHODOLOGY.md) explains how comparisons will work.

## How to read results

A result applies to a specific operation, library version, configuration, and environment. Unsupported behavior is not automatically a bug. An unresolved expectation is not a failure.

There is no universal “best library” score. We will show coverage and individual results, including changes across versions.

## Related projects

- [awesome-falsehood](https://github.com/kdeldycke/awesome-falsehood): reading material about mistaken assumptions.
- [Big List of Naughty Strings](https://github.com/minimaxir/big-list-of-naughty-strings): strings that expose input-handling problems.
- [fast-check](https://github.com/dubzzz/fast-check): property-based testing for JavaScript and TypeScript.

bad-pattern-list aims to connect documented assumptions to contextual expectations and reproducible library results.

## Community and license

Follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report vulnerabilities through the [security policy](SECURITY.md). Ask questions in [Issues](https://github.com/gorira-tatsu/bad-pattern-list/issues).

Original code and original cases use the [MIT license](LICENSE). External material keeps its own license; attribution and reuse permission are required. See [data provenance](docs/METHODOLOGY.md#sources-and-data).
