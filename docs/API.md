# JavaScript and TypeScript API

The package exposes a Node.js ESM API with TypeScript declarations. The hyphenated package name is a quoted module specifier, so it does not affect import syntax. There is no npm registry release yet. Install a local tarball from this repository to try the API in another project:

```sh
npm ci
npm run build
npm pack
# In your application:
npm install /path/to/bad-pattern-list/bad-pattern-list-0.1.0.tgz
```

```ts
import { getCases, runCases, type Case } from 'bad-pattern-list';

const cases: Case[] = await getCases();
const canadianDates = cases.filter(
  c => c.domain === 'date' && c.countries.includes('CA'),
);
const report = await runCases(canadianDates, {
  adapters: ['temporal', 'luxon'],
  timeoutMs: 3000,
});
console.log(report.summary);
```

Comparison libraries are optional. Install them in the application when needed, for example `npm install @js-temporal/polyfill luxon`. With no comparison libraries installed, `native-json` and `native-date` still work. Missing requested libraries produce `unsupported` results.

## Exports

| Export | Contract |
| --- | --- |
| `getRules(path?)` | Read and validate the bundled catalog, or an optional JSON file. |
| `parseRules(input)` | Validate a custom rule catalog and reject duplicate IDs. |
| `lintCases(input, rules)` | Validate the inputs and return semantic findings for the selected catalog. |
| `getCases()` | Read and validate a fresh array of all bundled cases. Filter with ordinary JavaScript. |
| `runCases(input, options?)` | Validate the supplied cases and run selected adapters. Defaults to available adapters and a 3,000 ms per-worker limit. Returns a report; callers decide which states fail their own tests. |
| `parseCases(input)` | Validate an array, including unique IDs, field bounds, source metadata and operation-specific expectations. Throws on malformed input. |
| `caseSchema` | Validate one case through `parse` or `safeParse`. |
| `Case`, `Domain`, `Expectation`, `Outcome`, `Source`, `Rule`, `LintFinding` | TypeScript types. |

Timeouts range from 1 to 60,000 milliseconds. Invalid inputs or adapter IDs reject the promise. A library execution error is recorded in a report row. The API never changes `process.exitCode` or prints a report.

For raw data, JSON subpaths are also exported:

```js
import names from 'bad-pattern-list/cases/name.json' with { type: 'json' };
```

JSON subpaths contain the named file only. Prefer `getCases()` to include future case files. This API uses Node.js filesystem and worker APIs; browser and CommonJS support are not promised. The package name remains unchanged while naming alternatives are considered.

## Rules and linting

```ts
import { getCases, getRules, lintCases, runCases } from 'bad-pattern-list';

const cases = await getCases();
const rules = await getRules();
const findings = lintCases(cases, rules);
if (findings.length) throw new Error(JSON.stringify(findings));
const report = await runCases(cases, { rules });
```

Execution rejects linked-rule errors but permits unlinked legacy inputs. Use `lintCases` for a strict collection-quality gate. Reports retain selected rules, a rules hash, and each row's rule ID. Custom catalogs can be passed through `options.rules`; no dynamic code or expression evaluation is performed.

Workers execute the package's compiled JavaScript without inheriting parent Node.js execution flags or preload hooks. This keeps module-eval and test-runner callers from changing worker startup.
