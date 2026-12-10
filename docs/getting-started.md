# Run your first rule comparison

This tutorial runs a country-specific comparison, checks the case collection, and examines raw input without inventing an expectation. Use Node.js 22 or 24.

## 1. Install the CLI

```sh
npm install --save-dev bad-pattern-list
npx bpl doctor --format markdown
```

For the following examples, use `npx bpl` instead of `node dist/cli.js` when using the npm package. Repository contributors can run `npm ci && npm run build` to use the source commands shown below. Install only the optional packages reported by doctor that you want to compare.

## 2. Check the collection

Check which optional packages are available. This command never installs them:

```sh
node dist/cli.js doctor --format markdown
```

```sh
node dist/cli.js lint --strict
```

Linting checks the case metadata and rule links. It does not execute the comparison libraries or analyze your application's TypeScript source. Read a finding's case and rule IDs to locate the affected definition. The [lint guide](LINT.md) explains severities and exit codes.

## 3. Compare Canadian date cases

```sh
node dist/cli.js run --region CA --domain date \
  --adapter temporal,luxon --format markdown
```

The report shows the expected and observed result for each selected case. Canada includes different timezone behaviors, so the cases retain explicit timezone identifiers. Use the [test inventory](TESTS.md) to inspect their dates and sources.

Add `--strict` when every selected result must match for a CI job to pass. Unsupported operations and unresolved expectations fail strict mode.

## 4. Pipe raw strings into a probe

```sh
printf '%s\n' 'Sora' 'Zoë Example' \
  | node dist/cli.js probe - --domain name --input-format lines \
      --adapter zod,valibot
```

These observations remain `unresolved`: no reviewed expected result was supplied. The string schemas preserve the input. They do not determine whether a person's name is valid.

## 5. Save a report

```sh
node dist/cli.js run --output results/current.json
node dist/cli.js run --format markdown --output results/current.md
```

The JSON report records the tested cases, rule references, library settings, runtime, and hashes. Keep it with the relevant commit when comparing changes.

Continue with the [CLI guide](CLI.md) for imports, JSON and NDJSON input, country selection, and report diffs. Use the [API reference](API.md) to run the same cases from JavaScript or TypeScript.
