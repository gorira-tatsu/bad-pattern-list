import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { adapters } from "../dist/adapters.js";

const [id, version, output, ...extra] = process.argv.slice(2);
const adapter = adapters.find((a) => a.id === id && a.package);
if (
  !adapter ||
  !version ||
  !/^\d+\.\d+\.\d+(?:[-+][A-Za-z0-9.-]+)?$/.test(version) ||
  !output ||
  (extra.length !== 0 &&
    (extra.length !== 2 || extra[0] !== "--tarball" || !extra[1]))
)
  throw new Error(
    "Usage: node scripts/compare-version.mjs <optional-adapter-id> <exact-version> <report.json> [--tarball <project.tgz>]",
  );
const destination = resolve(output);
const temporary = await mkdtemp(join(tmpdir(), "bpl-version-"));
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
try {
  let tarball = extra.length ? resolve(extra[1]) : null;
  if (!tarball) {
    const [packed] = JSON.parse(
      execFileSync(
        npm,
        ["pack", "--ignore-scripts", "--json", "--pack-destination", temporary],
        { encoding: "utf8" },
      ),
    );
    tarball = join(temporary, packed.filename);
  }
  await writeFile(
    join(temporary, "package.json"),
    JSON.stringify({
      name: "bpl-version-check",
      version: "0.0.0",
      private: true,
    }),
  );
  execFileSync(
    npm,
    [
      "install",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      "--save-exact",
      tarball,
      adapter.package + "@" + version,
    ],
    { cwd: temporary, stdio: "pipe" },
  );
  const dependencyTree = JSON.parse(
    execFileSync(npm, ["ls", "--all", "--omit=dev", "--json"], {
      cwd: temporary,
      encoding: "utf8",
    }),
  );
  const cli = join(temporary, "node_modules/bad-pattern-list/dist/cli.js");
  const execution = spawnSync(
    process.execPath,
    [cli, "run", "--domain", adapter.domain, "--adapter", adapter.id],
    { cwd: temporary, encoding: "utf8", maxBuffer: 24 * 1024 * 1024 },
  );
  if (execution.error || execution.signal || !execution.stdout)
    throw (
      execution.error ??
      new Error(execution.stderr || "Comparison produced no report")
    );
  const report = JSON.parse(execution.stdout);
  if (!Array.isArray(report.results) || ![0, 1, 2].includes(execution.status))
    throw new Error("Comparison did not produce a valid result report");
  report.commandExitCode = execution.status;
  const actual = report.adapters.find((a) => a.id === adapter.id);
  if (actual?.version !== version)
    throw new Error("Installed version does not match the requested version");
  report.installationLock = JSON.parse(
    await readFile(join(temporary, "package-lock.json"), "utf8"),
  );
  report.dependencyTree = dependencyTree;
  report.versionExperiment = {
    referenceRevision: execFileSync("git", ["rev-parse", "HEAD"], {
      encoding: "utf8",
    }).trim(),
    packedProjectSha256: createHash("sha256")
      .update(await readFile(tarball))
      .digest("hex"),
    package: adapter.package,
    version,
    adapter: id,
    policy:
      "Isolated install; dependency lifecycle scripts disabled; reference baseline unchanged.",
  };
  await writeFile(destination, JSON.stringify(report, null, 2) + "\n");
  process.exitCode = execution.status;
  process.stdout.write(
    JSON.stringify({ output: destination, summary: report.summary }) + "\n",
  );
} finally {
  await rm(temporary, { recursive: true, force: true });
}
