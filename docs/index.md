# Evidence-backed rule testing

bad-pattern-list connects a rule to its source, its test cases, and observed library behavior. Use it to challenge assumptions about phone numbers, dates, time zones, and personal-name strings.

[Get started](getting-started.md) · [Explore the rules](rules/index.md) · [See measured results](comparisons/latest.md)

![Country selection, stdin input, and phone library comparison](assets/cli-demo.gif)

The animation replays actual CLI results with illustrative timing. A [static transcript](DEMO.md) is available.

## Find the right document

| You want to… | Start here |
| --- | --- |
| Run a comparison or pipe in data | [Getting started](getting-started.md), then [CLI guide](CLI.md) |
| Check rule links and missing evidence | [Lint guide](LINT.md) |
| Import cases into a TypeScript project | [API reference](API.md) |
| Check a rule's conditions, exceptions, and sources | [Rule reference](rules/index.md) |
| See exactly which countries and boundaries are tested | [Test inventory](TESTS.md) |
| Compare library versions and outputs | [Measured results](comparisons/latest.md) and [adapter settings](ADAPTERS.md) |
| Understand what a match proves | [Methodology](METHODOLOGY.md) |
| Add a case or suggest another domain | [Contribution guide](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/CONTRIBUTING.md) and [coverage backlog](CATALOG.md) |

See [release preparation](RELEASING.md) for the npm packaging checks and publication status.

## Read the results in context

A rule states a condition and its scope. Cases exercise that condition with explicit inputs and expectations. An adapter runs a particular library operation. The report preserves versions, settings, evidence, and observed output.

Country labels describe a test's jurisdiction or location. They do not imply complete national coverage. Name tests exercise declared string policies, not a universal grammar for human names. Phone parsing does not establish ownership or delivery.

The CLI has zero production dependencies. Comparison libraries are optional. The package is available from this repository; there is no npm registry release yet.
