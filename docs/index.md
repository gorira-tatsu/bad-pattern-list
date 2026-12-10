# Test the assumptions in your code

Names, phone numbers, dates, email addresses, numeric values, corporate identifiers, and CSV tables have edge cases that common assumptions miss. bad-pattern-list turns those assumptions into sourced test cases you can run against real libraries.

## Start in one minute

```sh
npm install --save-dev bad-pattern-list
npx bpl doctor
npx bpl run --domain name --adapter native-json
```

The core has **zero production dependencies**. Install optional comparison libraries only when you need them. [Continue the quickstart](getting-started.md).

## Find a rule

- [Browse by topic](rules/index.md): phone numbers, dates, names and email.
- [Browse by country](rules/countries.md): local examples with explicit scope.
- [Look up a rule ID](rules/ids.md): stable IDs used in cases and reports.

Each explanation shows the mistaken assumption, an actual sample, what to do in your application, and the supporting sources. The English edition is the primary reference; [日本語版はこちら](ja/index.md).

## Check what libraries actually do

[Read the results](results.md) for observed mismatches and their limits. A library can reject a deliberately broad SMTP address while correctly implementing its own narrower signup policy. A mismatch needs an explanation, not just a score.

[Use the CLI](CLI.md) · [Import in TypeScript](API.md)

## See it run

![Country selection, stdin input and library comparison](assets/cli-demo.gif)

The animation replays actual CLI output; timing is illustrative. [Static transcript](DEMO.md).

## Go further

[Support and compatibility](SUPPORT.md) · [Contribute](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/CONTRIBUTING.md) · [Machine-readable documentation index](llms.txt)
