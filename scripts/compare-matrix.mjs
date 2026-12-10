import { execFile } from "node:child_process";
import { mkdir, readFile, writeFile, rm, cp, mkdtemp } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";
import { performance } from "node:perf_hooks";

function execute(file, args, options = {}) {
  return new Promise((resolve) => {
    execFile(file, args, options, (error, stdout, stderr) =>
      resolve({
        status: error
          ? typeof error.code === "number"
            ? error.code
            : null
          : 0,
        error: error && typeof error.code !== "number" ? error : null,
        signal: error?.signal,
        stdout,
        stderr,
      }),
    );
  });
}
import { adapters } from "../dist/adapters.js";

const args = process.argv.slice(2);
if (args.length > 1 || (args.length && args[0] !== "--publish"))
  throw new Error("Usage: node scripts/compare-matrix.mjs [--publish]");
const publish = args.includes("--publish");
const config = JSON.parse(await readFile("config/version-matrix.json", "utf8"));
if (
  config.schemaVersion !== 1 ||
  !Array.isArray(config.runs) ||
  !config.runs.length
)
  throw new Error("Invalid version matrix");
const planned = [];
const seen = new Set();
for (const item of config.runs) {
  const adapter = adapters.find((a) => a.id === item.adapter && a.package);
  if (!adapter || !Array.isArray(item.versions) || !item.versions.length)
    throw new Error("Invalid matrix adapter");
  for (const version of item.versions) {
    if (
      typeof version !== "string" ||
      !/^\d+\.\d+\.\d+(?:[-+][A-Za-z0-9.-]+)?$/.test(version)
    )
      throw new Error("Matrix versions must be exact");
    const key = adapter.id + "-" + version;
    if (seen.has(key)) throw new Error("Duplicate matrix run: " + key);
    seen.add(key);
    planned.push({
      key,
      adapter: adapter.id,
      package: adapter.package,
      domain: adapter.domain,
      version,
    });
  }
}
const output = "results/version-matrix";
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
const started = performance.now();
const packDirectory = await mkdtemp(join(tmpdir(), "bpl-matrix-"));
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const rows = new Array(planned.length);
const datasets = new Map();
async function compare(run, index, tarball) {
  const directory = join(output, run.key);
  await mkdir(directory, { recursive: true });
  const reportPath = join(directory, "report.json");
  const execution = await execute(
    process.execPath,
    [
      "scripts/compare-version.mjs",
      run.adapter,
      run.version,
      reportPath,
      "--tarball",
      tarball,
    ],
    {
      encoding: "utf8",
      timeout: 180000,
      maxBuffer: 24 * 1024 * 1024,
    },
  );
  const row = {
    ...run,
    status: "failed",
    exitCode: execution.status,
    report: null,
    artifact: null,
    summary: null,
  };
  try {
    if (execution.error || execution.signal)
      throw (
        execution.error ??
        new Error("Comparison terminated: " + execution.signal)
      );
    const report = JSON.parse(await readFile(reportPath, "utf8"));
    if (!report.results?.length || report.adapters[0]?.version !== run.version)
      throw new Error("Missing results or wrong installed version");
    const previous = datasets.get(run.domain);
    if (previous && previous !== report.datasetHash + report.rulesHash)
      throw new Error("Cases changed during the matrix: " + run.domain);
    datasets.set(run.domain, report.datasetHash + report.rulesHash);
    if (report.versionExperiment?.packedProjectSha256 !== packedProjectSha256)
      throw new Error("Project tarball changed during the matrix");
    row.report = reportPath;
    row.summary = report.summary;
    row.datasetHash = report.datasetHash;
    row.rulesHash = report.rulesHash;
    const provenance = await execute(
      process.execPath,
      ["scripts/update-provenance.mjs", reportPath, directory],
      {
        encoding: "utf8",
        timeout: 180000,
        maxBuffer: 12 * 1024 * 1024,
      },
    );
    if (provenance.status !== 0)
      throw new Error(
        "Artifact verification failed: " +
          (provenance.stderr || provenance.error?.message || provenance.signal),
      );
    const artifact = JSON.parse(
      await readFile(join(directory, "provenance.json"), "utf8"),
    );
    const identity = artifact.packages.find(
      (p) => p.name === run.package && p.version === run.version,
    );
    if (!identity?.artifact?.sha256)
      throw new Error("Artifact SHA-256 was not recorded");
    const installed =
      report.installationLock?.packages?.["node_modules/" + run.package];
    if (
      installed?.version !== run.version ||
      installed.integrity !== identity.artifact.npmIntegrity
    )
      throw new Error(
        "Installed lock does not match the verified registry artifact",
      );
    row.installationIntegrityVerified = true;
    row.artifact = identity;
    row.status =
      [0, 1].includes(execution.status) &&
      report.summary["execution-error"] === 0
        ? "completed"
        : "execution-errors";
  } catch (error) {
    row.error = error instanceof Error ? error.message : String(error);
    await writeFile(
      join(directory, "failure.txt"),
      row.error + "\n" + (execution.stderr ?? ""),
    );
  }
  rows[index] = row;
  process.stdout.write(
    JSON.stringify({
      adapter: row.adapter,
      version: row.version,
      status: row.status,
      summary: row.summary,
    }) + "\n",
  );
}
let packedProjectSha256;
try {
  const packed = await execute(
    npm,
    ["pack", "--ignore-scripts", "--json", "--pack-destination", packDirectory],
    { encoding: "utf8", timeout: 180000, maxBuffer: 24 * 1024 * 1024 },
  );
  if (packed.status !== 0)
    throw new Error(
      "Project pack failed: " + (packed.stderr || packed.error?.message),
    );
  const tarball = join(packDirectory, JSON.parse(packed.stdout)[0].filename);
  packedProjectSha256 = createHash("sha256")
    .update(await readFile(tarball))
    .digest("hex");
  let next = 0;
  async function worker() {
    while (next < planned.length) {
      const index = next++;
      await compare(planned[index], index, tarball);
    }
  }
  await Promise.all([worker(), worker()]);
} finally {
  await rm(packDirectory, { recursive: true, force: true });
}
const summary = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  config: "config/version-matrix.json",
  execution: {
    concurrency: 2,
    packCount: 1,
    packedProjectSha256,
    elapsedSeconds: Number(((performance.now() - started) / 1000).toFixed(3)),
  },
  policy:
    "Explicit pinned version sample. Mismatches are observed contract differences; execution/install/integrity failures fail the matrix. Old package versions and historical rule periods are separate dimensions.",
  environment: {
    node: process.version,
    platform: process.platform,
    arch: process.arch,
  },
  runs: rows,
};
await writeFile(
  join(output, "summary.json"),
  JSON.stringify(summary, null, 2) + "\n",
);
if (publish) {
  const destination = "docs/comparisons/versions";
  await rm(destination, { recursive: true, force: true });
  await mkdir(destination, { recursive: true });
  for (const row of rows) {
    if (row.report) {
      await cp(row.report, join(destination, row.key + ".json"));
      row.report = "versions/" + row.key + ".json";
    }
    if (row.artifact) {
      await cp(
        join(output, row.key, "provenance.json"),
        join(destination, row.key + ".artifacts.json"),
      );
      row.artifactRecord = "versions/" + row.key + ".artifacts.json";
    }
  }
  await writeFile(
    "docs/comparisons/version-matrix.json",
    JSON.stringify(summary, null, 2) + "\n",
  );
  const lines = [
    "# Multiple-version comparisons",
    "",
    `Measured ${summary.generatedAt}. ${rows.length} isolated adapter/version runs on ${process.version}. Each domain uses the same case and rule snapshot across its version pair.`,
    "",
    "These are selected exact releases, not a supported version range or a claim that older data requires older software. Historical rule periods remain part of the case evidence. No dependency baseline is automatically accepted or rewritten.",
    "",
    "| Adapter / package | Exact version | Status | Match | Mismatch | Unsupported | Execution error |",
    "| --- | --- | --- | ---: | ---: | ---: | ---: |",
    ...rows.map(
      (r) =>
        `| ${r.adapter} / [${r.package}](https://www.npmjs.com/package/${r.package}/v/${r.version}) | ${r.version} | ${r.report ? `[${r.status}](${r.report})` : r.status} | ${r.summary?.match ?? "-"} | ${r.summary?.mismatch ?? "-"} | ${r.summary?.unsupported ?? "-"} | ${r.summary?.["execution-error"] ?? "-"} |`,
    ),
    "",
    `One project tarball was packed and reused across two concurrent isolated workers. Total elapsed time: ${summary.execution.elapsedSeconds} seconds on this machine, including installs and artifact verification. This is a single-run observation, not a speedup benchmark.`,
    "",
    "## Exact artifact hashes",
    "",
    "These full SHA-256 values identify npm tarball bytes, verified against registry integrity. Each artifact record includes observed tags, source commit, timestamps, and reference-lock comparison. The report separately retains the resolved installation lock and dependency tree.",
    "",
    ...rows.flatMap((r) => [
      `### ${r.adapter} ${r.version}`,
      "",
      r.artifact
        ? `[Exact npm version](${r.artifact.packageURL}) · [Tarball](${r.artifact.artifact.url}) · [Artifact and tag records](${r.artifactRecord})`
        : "Artifact verification did not complete.",
      "",
      r.artifact
        ? `SHA-256: \`${r.artifact.artifact.sha256}\``
        : `Failure: ${r.error ?? r.status}`,
      "",
    ]),
    "## Reproduce",
    "",
    "```sh",
    "npm ci",
    "npm run build",
    "node scripts/compare-matrix.mjs",
    "# After reviewing all outcomes, publish the measured matrix:",
    "node scripts/compare-matrix.mjs --publish",
    "```",
    "",
    "The default command writes only `results/version-matrix/`. The publication flag copies reports into documentation. Exact versions live in `config/version-matrix.json`. Dependency lifecycle scripts are disabled in temporary installs. Mismatches do not fail this observation workflow; installation, execution, and artifact-verification errors do.",
    "",
    "Zod email uses the common `z.string().email()` API in both major versions. Its practical email pattern is compared against the declared SMTP profile; differences are retained. [Email evidence](../evidence/email.md) explains the contract.",
    "",
    "[Machine-readable matrix](version-matrix.json) · [Artifact methodology](../PROVENANCE.md)",
    "",
  ];
  await writeFile("docs/comparisons/version-matrix.md", lines.join("\n"));
}
if (rows.some((row) => row.status !== "completed")) process.exitCode = 1;
