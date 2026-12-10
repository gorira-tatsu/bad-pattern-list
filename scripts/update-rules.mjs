import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";

const rules = JSON.parse(await readFile("rules/catalog.json", "utf8"));
const cases = [];
for (const file of (await readdir("cases"))
  .filter((file) => file.endsWith(".json"))
  .sort())
  for (const test of JSON.parse(await readFile("cases/" + file, "utf8")))
    cases.push({ file, test });
const ids = new Set(rules.map((rule) => rule.id));
if (ids.size !== rules.length) throw new Error("Duplicate rule ID");
for (const { test } of cases)
  if (!ids.has(test.ruleId))
    throw new Error("Unlinked bundled case: " + test.id);
const cell = (text) =>
  String(text).replaceAll("|", "&#124;").replaceAll("\n", " ");
await mkdir("docs/rules", { recursive: true });
for (const rule of rules) {
  const linked = cases.filter(({ test }) => test.ruleId === rule.id);
  const lines = [
    "# " + rule.title,
    "",
    "`" + rule.id + "` · " + rule.kind,
    "",
    rule.assertion,
    "",
    "## Scope",
    "",
    "- Countries/territories: " +
      (rule.scope.countries.join(", ") || "geographically general") +
      ".",
    "- Operations: " +
      rule.scope.operations.map((op) => "`" + op + "`").join(", ") +
      ".",
    "- Period or edition: " + rule.scope.period,
    "",
    "The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.",
    "",
    "## Exceptions and limits",
    "",
    ...rule.exceptions.map((exception) => "- " + exception),
    "",
    "## Evidence",
    "",
    ...rule.sources.flatMap((source) => [
      `- [${source.kind}: ${source.section}](${source.url})`,
      `  Accessed ${source.accessed}. ${source.note}`,
    ]),
    "",
    "## Executable cases",
    "",
    "| Case | Countries | Operation |",
    "| --- | --- | --- |",
    ...linked.map(
      ({ file, test }) =>
        `| [${test.id}](../../cases/${file}) | ${cell(test.countries.join(", ") || "general")} | ${test.operation} |`,
    ),
    "",
    "Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.",
    "",
    "[Rule catalog](index.md) · [All tests](../TESTS.md)",
    "",
  ];
  await writeFile("docs/rules/" + rule.id + ".md", lines.join("\n"));
}
const index = [
  "# Rule catalog",
  "",
  `${rules.length} reusable rules link ${cases.length} executable cases to explicit contracts, scope, evidence, and exceptions.`,
  "",
  "A rule states what to check. A case gives concrete input and an expected result. A report records what each implementation returned. These are separate records; updating observed results must not silently change expectations.",
  "",
  "The kind distinguishes a standard, official reference, guidance, or project policy. An official timezone dataset is maintained reference data, not legislation. Exact field acceptance and display choices remain project policies even when a standard supplies part of the background.",
  "",
  "Run `node dist/cli.js lint --strict` to check bundled references and metadata. The linter does not establish that a source is accurate, current, legally applicable, or sufficient for every possible input. Period and exception text require review.",
  "",
  "| Rule | Kind | Countries/territories | Operations | Cases |",
  "| --- | --- | --- | --- | ---: |",
  ...rules.map(
    (rule) =>
      `| [${rule.title}](${rule.id}.md) | ${rule.kind} | ${cell(rule.scope.countries.join(", ") || "general")} | ${rule.scope.operations.join(", ")} | ${cases.filter(({ test }) => test.ruleId === rule.id).length} |`,
  ),
  "",
  "## Maintain a rule",
  "",
  "1. Edit `rules/catalog.json` with a stable rule ID, assertion, scope, exceptions, and precise sources.",
  "2. Link cases through `ruleId`. Keep their concrete expectations and evidence explicit.",
  "3. Run the linter and relevant comparisons. Review behavioral changes before updating the regression baseline.",
  "4. Regenerate these pages with `node scripts/update-rules.mjs`.",
  "",
  "Existing rule IDs remain stable when wording is clarified. Use a new ID when the contract changes enough that old and new results should not be treated as the same rule.",
  "",
  "[Machine-readable catalog](../../rules/catalog.json) · [Test inventory](../TESTS.md)",
  "",
];
await writeFile("docs/rules/index.md", index.join("\n"));
