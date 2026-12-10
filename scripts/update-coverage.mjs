import { readdir, readFile, writeFile } from "node:fs/promises";
import { parseCases } from "../dist/schema.js";

const files = (await readdir("cases"))
  .filter((f) => f.endsWith(".json"))
  .sort();
const entries = [];
for (const file of files)
  for (const test of parseCases(
    JSON.parse(await readFile("cases/" + file, "utf8")),
  ))
    entries.push({ file, test });
const domains = [
  "phone",
  "date",
  "name",
  "email",
  "json",
  "decimal",
  "identifier",
  "csv",
];
const codes = [
  ...new Set(entries.flatMap(({ test }) => test.countries)),
].sort();
const countryNames = {
  AU: "Australia",
  CA: "Canada",
  CN: "China",
  DE: "Germany",
  ES: "Spain",
  FR: "France",
  GB: "United Kingdom",
  HK: "Hong Kong",
  IE: "Ireland",
  IT: "Italy",
  JP: "Japan",
  NL: "Netherlands",
  TW: "Taiwan",
  US: "United States",
};
const count = (code, domain) =>
  entries.filter(
    ({ test }) =>
      test.domain === domain &&
      (code === "general"
        ? !test.countries.length
        : test.countries.includes(code)),
  ).length;
const escape = (value) =>
  String(value)
    .replaceAll("|", "&#124;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\n", " ");
const preview = (value) => {
  const text = JSON.stringify(value);
  return escape(text.length > 55 ? text.slice(0, 52) + "..." : text);
};
const lines = [
  "# Test inventory",
  "",
  `${entries.length} executable cases across ${codes.length} country/territory labels, plus geographically general cases. This is coverage of the listed operations and examples, not complete validation of any country.`,
  "",
  "Every asserted case carries source URLs, specific sections, access dates, and an explanation. Source completeness here means evidence for that case, not evidence for every local rule. A shared numbering system or time zone does not establish independent implementation evidence.",
  "",
  "| Country / territory | Code | Phone | Date | Name | Email |",
  "| --- | --- | ---: | ---: | ---: | ---: |",
  ...codes.map(
    (code) =>
      `| ${countryNames[code] ?? code} | ${code} | ${domains.map((domain) => count(code, domain)).join(" | ")} |`,
  ),
  `| Geographically general | none | ${domains.map((domain) => count("general", domain)).join(" | ")} |`,
  "",
  "Names remain general unless their policy is explicitly country-specific. A script never determines nationality. Negative phone length cases do not establish valid-range coverage. Date tests identify particular zones and dates, not all zones in the country.",
  "",
  "## What the operations test",
  "",
  "- Phone: full-field pattern validation, E.164 normalization, and declared national display. No ownership, deliverability, or live subscriber check.",
  "- Date: strict full-date parsing and calendar-day versus elapsed-hour arithmetic. Historical timezone data is cited explicitly.",
  "- Email: selected ASCII SMTP mailbox syntax and octet limits. No DNS, delivery, or identity proof.",
  "- Name: exact string preservation and a declared nonempty policy. No universal name-validity claim.",
  "",
  "[Regional phone evidence: EU](evidence/phone-eu.md) · [North America and East Asia](evidence/phone-asia-na.md) · [Regional dates](evidence/date-regions.md) · [Boundary contracts](evidence/boundaries.md)",
  "",
  "## Executable cases",
  "",
  "Previews below may be shortened. Open the case file for exact inputs, expectations, provenance, and every source section.",
  "",
  "| Case / data file | Rule | Countries | Operation | Input preview | Expected | Primary reference |",
  "| --- | --- | --- | --- | --- | --- | --- |",
  ...entries.map(
    ({ file, test: c }) =>
      `| [${c.id}](../cases/${file}) | ${c.ruleId ? `[${c.ruleId}](rules/${c.ruleId}.md)` : "unlinked"} | ${c.countries.join(", ") || "general"} | ${c.operation} | ${preview(c.input)} | ${c.expected.kind === "equals" ? preview(c.expected.value) : "unresolved"} | ${c.sources[0] ? `[${c.sources[0].kind}](${c.sources[0].url})` : "none"} |`,
  ),
  "",
  "## Runner and package checks",
  "",
];
for (const file of (await readdir("test"))
  .filter((f) => f.endsWith(".test.mjs"))
  .sort()) {
  const text = await readFile("test/" + file, "utf8");
  for (const match of text.matchAll(/test\(\s*["']([^"']+)["']/g))
    lines.push(`- [${match[1]}](../test/${file})`);
}
lines.push(
  "",
  "Run `npm test` for regression and integration tests. Run `node scripts/package-smoke.mjs` after building for an isolated tarball install, public ESM imports, native execution, and an optional phone-library installation.",
  "",
  "Regenerate this inventory with `node scripts/update-coverage.mjs` after building. Comparison outcomes are published separately in [the measured report](comparisons/latest.md).",
  "",
);
await writeFile("docs/TESTS.md", lines.join("\n"));
