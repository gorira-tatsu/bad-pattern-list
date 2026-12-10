# Use the cases in another project

Use the bundled runner when a supported adapter matches your operation. Use the data and validation imports when your application already has its own validator. Neither approach needs a new test framework.

The package has not been published to npm yet. For a local consumer, run `npm pack` in this repository and install the resulting tarball with `npm install --save-dev /path/to/bad-pattern-list-0.1.0.tgz`.

## Compare supported packages

```ts
import { getCases } from 'bad-pattern-list/data';
import { runCases } from 'bad-pattern-list';

const cases = (await getCases()).filter(c => c.domain === 'email');
const report = await runCases(cases, {
  adapters: ['validator-email', 'zod-email'],
});

for (const row of report.results) {
  if (row.state !== 'match') {
    console.log(row.caseId, row.adapter, row.state, row.outcome);
  }
}
```

Install the selected comparison packages in the consumer project. An unavailable package is reported as unsupported; it is never installed implicitly. A mismatch is an observed difference from the case's stated contract, not automatically a defect in the library.

## Test your own validator

This example uses Node's built-in test runner. The same assertion works inside an existing test framework.

```ts
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getCases } from 'bad-pattern-list/data';
import { isAcceptedEmail } from './my-application.js';

for (const c of await getCases()) {
  if (c.domain !== 'email' || c.operation !== 'validate-email') continue;
  if (c.expected.kind !== 'equals') continue;
  test(c.id, () => {
    assert.deepEqual(isAcceptedEmail(c.input), c.expected.value);
  });
}
```

`isAcceptedEmail` is your application function. Read the email rule before adopting its expectations: this corpus includes SMTP syntax that a product's deliberately narrower signup policy may reject. Record that policy difference instead of silently changing the imported fixture.

## Validate custom cases without Node APIs

```ts
import { parseCases, parseRules, lintCases } from 'bad-pattern-list/validation';

const cases = parseCases(untrustedCaseData);
const rules = parseRules(untrustedRuleData);
const findings = lintCases(cases, rules);
```

The validation entry contains no Node runtime imports and does not load comparison libraries. Supply your own input values in place of `untrustedCaseData` and `untrustedRuleData`. Loading bundled files through `bad-pattern-list/data` and running isolated workers through the root entry require Node.js.

For a known subset, import a JSON file directly:

```ts
import emails from 'bad-pattern-list/cases/email.json' with { type: 'json' };
```

Pin the package version, retain case IDs and rule IDs in test output, and review fixture changes during upgrades. The [API guide](API.md), [adapter guide](ADAPTERS.md), and [multiple-version matrix](comparisons/version-matrix.md) cover execution and extension.
