import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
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
let provenance;
let provenanceText;
let provenanceMarkdown;
try {
  provenanceText = await readFile("docs/comparisons/provenance.json", "utf8");
  provenance = JSON.parse(provenanceText);
  provenanceMarkdown = await readFile("docs/comparisons/provenance.md", "utf8");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
if (
  provenance?.report?.sha256 !==
    createHash("sha256").update(raw).digest("hex") ||
  !provenanceMarkdown
) {
  const stage = await mkdtemp(join(tmpdir(), "bpl-publication-"));
  try {
    const captured = join(stage, "latest.json");
    await writeFile(captured, raw);
    execFileSync(
      process.execPath,
      ["scripts/update-provenance.mjs", captured, stage],
      { stdio: "inherit" },
    );
    provenanceText = await readFile(join(stage, "provenance.json"), "utf8");
    provenanceMarkdown = await readFile(join(stage, "provenance.md"), "utf8");
    provenance = JSON.parse(provenanceText);
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
}
if (provenance.report.sha256 !== createHash("sha256").update(raw).digest("hex"))
  throw new Error("Provenance does not match the report");
const rows = report.adapters.map((adapter) => {
  const results = report.results.filter((row) => row.adapter === adapter.id);
  const count = (state) => results.filter((row) => row.state === state).length;
  const artifact = adapter.package
    ? provenance.packages.find(
        (p) => p.name === adapter.package && p.version === adapter.version,
      )
    : provenance.natives.find((p) => p.adapter === adapter.id);
  const url = artifact?.packageURL ?? artifact?.url ?? "https://nodejs.org/";
  const digest = artifact?.artifact?.sha256 ?? artifact?.sha256;
  const fingerprint = digest
    ? `[${digest.slice(0, 12)}…](docs/comparisons/provenance.md)`
    : "unavailable";
  return `| [${adapter.package ?? adapter.id}](${url}) | ${adapter.version} | ${adapter.domain} | ${count("match")}/${results.length} | ${count("mismatch")} | ${count("unsupported")} | ${fingerprint} |`;
});
const section = [
  "## Measured library results",
  "",
  `Snapshot: ${report.generatedAt.slice(0, 10)}. ${report.cases.length} curated cases, ${report.results.length} comparisons. Node.js ${report.environment.node}.`,
  "",
  "| Package / reference | Version | Domain | Match / checks | Mismatch | Unsupported | SHA-256 prefix |",
  "| --- | --- | --- | ---: | ---: | ---: | --- |",
  ...rows,
  "",
  "[Full SHA-256 values, exact tarballs, confirmed Git tags, and upstream version status](docs/comparisons/provenance.md). npm hashes identify tarball bytes; native hashes identify the executed local Node binary.",
  "",
  `Execution errors: ${report.summary["execution-error"]}. Unresolved expectations: ${report.summary.unresolved}.`,
  "",
  "These counts describe this corpus, not overall library accuracy. The name adapters use string schemas to test preservation and nonempty policy, not human-name validity. Email mismatches expose differences between library defaults and the selected ASCII SMTP contract; they are not a universal defect ranking. The native-date adapter does not support non-UTC timezone arithmetic. The phone packages share Google's libphonenumber lineage, so agreement is not independent evidence.",
  "",
  "[Every result and its evidence](docs/comparisons/latest.md) · [Raw JSON with versions and hashes](docs/comparisons/latest.json) · [Adapter settings](docs/ADAPTERS.md)",
  "",
  "Regenerate after `npm ci && npm run build` with `node scripts/update-results.mjs`. This command refreshes artifact provenance from npm/Git when the report changes. Review changed expectations separately; it only publishes observations.",
].join("\n");
const readme = await readFile("README.md", "utf8");
const marker = /<!-- comparison:start -->[\s\S]*?<!-- comparison:end -->/;
if (!marker.test(readme))
  throw new Error("README comparison markers are missing");
await mkdir("docs/comparisons", { recursive: true });
await writeFile("docs/comparisons/latest.json", raw);
await writeFile(
  "docs/comparisons/latest.md",
  markdown(report).trimEnd() + "\n",
);
await writeFile("docs/comparisons/provenance.json", provenanceText);
await writeFile("docs/comparisons/provenance.md", provenanceMarkdown);
await writeFile(
  "README.md",
  readme.replace(
    marker,
    `<!-- comparison:start -->\n${section}\n<!-- comparison:end -->`,
  ),
);
