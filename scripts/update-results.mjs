import { execFileSync } from "node:child_process";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { markdown, parseReport } from "../dist/runner.js";

const raw = process.argv[2]
  ? await readFile(process.argv[2], "utf8")
  : execFileSync(process.execPath, ["dist/cli.js", "run"], {
      encoding: "utf8",
      maxBuffer: 12 * 1024 * 1024,
    });
const report = JSON.parse(raw);
parseReport(report);
if (report.summary["execution-error"] > 0)
  throw new Error("Resolve execution errors before publishing a snapshot");
await mkdir("docs/comparisons", { recursive: true });
await writeFile("docs/comparisons/latest.json", raw);
await writeFile(
  "docs/comparisons/latest.md",
  markdown(report).trimEnd() + "\n",
);
const rows = report.adapters.map((adapter) => {
  const results = report.results.filter((row) => row.adapter === adapter.id);
  const count = (state) => results.filter((row) => row.state === state).length;
  return `| ${adapter.package ?? adapter.id} | ${adapter.version} | ${adapter.domain} | ${count("match")}/${results.length} | ${count("mismatch")} | ${count("unsupported")} |`;
});
const section = [
  "## Measured library results",
  "",
  `Snapshot: ${report.generatedAt.slice(0, 10)}. ${report.cases.length} curated cases, ${report.results.length} comparisons. Node.js ${report.environment.node}.`,
  "",
  "| Package / reference | Version | Domain | Match / checks | Mismatch | Unsupported |",
  "| --- | --- | --- | ---: | ---: | ---: |",
  ...rows,
  "",
  `Execution errors: ${report.summary["execution-error"]}. Unresolved expectations: ${report.summary.unresolved}.`,
  "",
  "These counts describe this corpus, not overall library accuracy. Zod and Valibot use string schemas to test preservation and nonempty policy; they do not validate human names. The five native-date unsupported checks require non-UTC timezone arithmetic. The phone packages share Google's libphonenumber lineage, so agreement is not independent evidence.",
  "",
  "[Every result and its evidence](docs/comparisons/latest.md) · [Raw JSON with versions and hashes](docs/comparisons/latest.json) · [Adapter settings](docs/ADAPTERS.md)",
  "",
  "Regenerate after `npm ci && npm run build` with `node scripts/update-results.mjs`. Review changed expectations separately; this command only publishes observations.",
].join("\n");
const readme = await readFile("README.md", "utf8");
const marker = /<!-- comparison:start -->[\s\S]*?<!-- comparison:end -->/;
if (!marker.test(readme))
  throw new Error("README comparison markers are missing");
await writeFile(
  "README.md",
  readme.replace(
    marker,
    `<!-- comparison:start -->\n${section}\n<!-- comparison:end -->`,
  ),
);
