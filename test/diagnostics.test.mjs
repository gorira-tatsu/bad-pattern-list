import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cp, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const invoke = (args, directory = root) =>
  spawnSync(process.execPath, [join(directory, "dist/cli.js"), ...args], {
    encoding: "utf8",
    cwd: directory,
  });

test("doctor reports actual selected adapters without running cases", () => {
  const result = invoke(["doctor", "--adapter", "native-json,zod"]);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, "");
  const report = JSON.parse(result.stdout);
  assert.equal(report.node, process.version);
  assert.equal(report.ready, true);
  assert.deepEqual(
    report.adapters.map((adapter) => adapter.id),
    ["native-json", "zod"],
  );
  assert.equal(report.adapters[0].availability, "built-in");
  assert.equal(report.adapters[1].availability, "installed");
  assert.match(report.adapters[1].version, /^\d+\.\d+\.\d+/);
  assert.equal(report.adapters[1].installCommand, null);
  const markdown = invoke([
    "doctor",
    "--adapter",
    "native-json",
    "--format",
    "markdown",
  ]);
  assert.equal(markdown.status, 0, markdown.stderr);
  assert.match(markdown.stdout, /Availability checks only/);
  assert.match(markdown.stdout, /native-json/);
});

test("structured usage errors preserve stdout and offer available alternatives", () => {
  for (const [args, code, suggestion] of [
    [["rn"], "BPL_UNKNOWN_COMMAND", "run"],
    [["run", "--adapter", "zdo"], "BPL_UNKNOWN_ADAPTER", "zod"],
    [["doctor", "--adapter", "zdo"], "BPL_UNKNOWN_ADAPTER", "doctor"],
    [["run", "--jobs", "0"], "BPL_INVALID_OPTION", "--jobs 1"],
    [["run", "--wat"], "BPL_INVALID_OPTION", "--help"],
    [["run", "/does/not/exist/bpl.json"], "BPL_FILE_NOT_FOUND", "stdin"],
  ]) {
    const result = invoke([...args, "--error-format", "json"]);
    assert.equal(result.status, 2);
    assert.equal(result.stdout, "");
    const error = JSON.parse(result.stderr);
    assert.equal(error.code, code);
    assert.equal(typeof error.message, "string");
    assert.ok(error.suggestions.some((text) => text.includes(suggestion)));
  }
  const legacy = invoke(["rn"]);
  assert.deepEqual(JSON.parse(legacy.stderr), { error: "Unknown command: rn" });
});

test("missing optional packages have exact install remedies and remain unsupported", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "bpl-doctor-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const path of [
    "dist",
    "cases",
    "rules",
    "schema",
    "package.json",
    "npm-shrinkwrap.json",
  ])
    await cp(join(root, path), join(directory, path), { recursive: true });
  const check = invoke(["doctor", "--adapter", "zod", "--strict"], directory);
  assert.equal(check.status, 1, check.stderr);
  const report = JSON.parse(check.stdout);
  assert.equal(report.ready, false);
  assert.equal(report.adapters[0].availability, "missing");
  assert.equal(report.adapters[0].version, null);
  assert.equal(
    report.adapters[0].installCommand,
    `npm install --save-dev --save-exact zod@${report.adapters[0].referenceVersion}`,
  );
  assert.equal(
    invoke(["doctor", "--adapter", "native-json", "--strict"], directory)
      .status,
    0,
  );
  const run = invoke(
    [
      "run",
      "--case",
      "name.mononym",
      "--adapter",
      "zod",
      "--error-format=json",
    ],
    directory,
  );
  assert.equal(run.status, 0, run.stderr);
  assert.equal(JSON.parse(run.stdout).results[0].state, "unsupported");
  const diagnostic = JSON.parse(run.stderr);
  assert.equal(diagnostic.code, "BPL_MISSING_PACKAGE");
  assert.deepEqual(diagnostic.suggestions, [report.adapters[0].installCommand]);
});
