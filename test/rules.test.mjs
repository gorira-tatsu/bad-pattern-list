import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lintCases, parseRules, runCases } from "bad-pattern-list";

const fixture = JSON.parse(
  await readFile(new URL("../cases/name.json", import.meta.url)),
)[0];
const sample = { ...fixture, countries: ["CA"], ruleId: "test.preserve" };
const rule = {
  id: "test.preserve",
  revision: "1",
  title: "Preserve a string",
  kind: "policy",
  assertion: "Return the original string without normalization.",
  scope: {
    countries: ["CA"],
    operations: ["preserve"],
    period: "Application policy; no legal effective period",
  },
  exceptions: [],
  sources: fixture.sources,
};
const cli = new URL("../dist/cli.js", import.meta.url).pathname;
const invoke = (args, input) =>
  spawnSync(process.execPath, [cli, ...args], { input, encoding: "utf8" });
async function temporary(t) {
  const directory = await mkdtemp(join(tmpdir(), "bpl-rules-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const path = join(directory, "rules.json");
  await writeFile(path, JSON.stringify([rule]));
  return { directory, path };
}

test("rule lint checks references, operation and all country labels", () => {
  assert.deepEqual(lintCases([sample], [rule]), []);
  for (const [change, code] of [
    [{ ruleId: "missing.rule" }, "unknown-rule"],
    [{ countries: [] }, "country-scope"],
    [{ countries: ["CA", "US"] }, "country-scope"],
    [
      { operation: "nonempty", expected: { kind: "equals", value: true } },
      "operation-scope",
    ],
  ]) {
    const findings = lintCases([{ ...sample, ...change }], [rule]);
    assert.ok(findings.some((f) => f.code === code && f.severity === "error"));
  }
  const { ruleId, ...unlinked } = sample;
  const findings = lintCases(
    [
      {
        ...unlinked,
        sources: [],
        expected: { kind: "unresolved", reason: "Needs review" },
      },
    ],
    [rule],
  );
  assert.deepEqual(findings.map((f) => f.code).sort(), [
    "missing-evidence",
    "missing-rule",
    "unresolved-expectation",
  ]);
  assert.ok(findings.every((f) => f.severity === "warning"));
});

test("rule parser rejects duplicate IDs, malformed metadata and unsupported scopes", () => {
  assert.throws(() => parseRules([rule, rule]), /Duplicate rule ID/);
  for (const changed of [
    { sources: [] },
    { kind: "law" },
    { id: "../escape" },
    { scope: { ...rule.scope, operations: [] } },
    { scope: { ...rule.scope, operations: ["preserve", "preserve"] } },
    { scope: { ...rule.scope, countries: ["CA", "CA"] } },
    { scope: { ...rule.scope, countries: ["ca"] } },
    { scope: { ...rule.scope, period: "" } },
    { unexpected: true },
  ])
    assert.throws(() => parseRules([{ ...rule, ...changed }]));
});

test("lint CLI distinguishes errors, warnings, strict mode, and malformed input", async (t) => {
  const { path } = await temporary(t);
  const args = ["lint", "-", "--rules", path];
  const clean = invoke(args, JSON.stringify(sample));
  assert.equal(clean.status, 0, clean.stderr);
  assert.deepEqual(JSON.parse(clean.stdout), {
    valid: true,
    cases: 1,
    rules: 1,
    errors: 0,
    warnings: 0,
    findings: [],
  });
  const error = invoke(args, JSON.stringify({ ...sample, countries: ["US"] }));
  assert.equal(error.status, 1);
  assert.equal(JSON.parse(error.stdout).findings[0].code, "country-scope");
  const { ruleId, ...unlinked } = sample;
  assert.equal(invoke(args, JSON.stringify(unlinked)).status, 0);
  assert.equal(
    invoke([...args, "--strict"], JSON.stringify(unlinked)).status,
    1,
  );
  assert.equal(invoke(args, "{").status, 2);
  assert.equal(invoke(["lint", "--rules", "-"], "").status, 2);
  const md = invoke([...args, "--format", "markdown"], JSON.stringify(sample));
  assert.equal(md.status, 0);
  assert.match(md.stdout, /1 cases; 0 errors; 0 warnings/);
  const listed = invoke(["rules", "--rules", path]);
  assert.equal(listed.status, 0);
  assert.equal(JSON.parse(listed.stdout)[0].id, rule.id);
});

test("execution resolves custom rules, snapshots evidence, and rejects incompatible references", async (t) => {
  const { path, directory } = await temporary(t);
  const report = await runCases([sample], {
    rules: [rule],
    adapters: ["native-json"],
  });
  assert.equal(report.results[0].state, "match");
  assert.equal(report.results[0].ruleId, rule.id);
  assert.deepEqual(report.rules, [rule]);
  assert.match(report.rulesHash, /^[a-f0-9]{64}$/);
  await assert.rejects(
    runCases([{ ...sample, countries: ["US"] }], {
      rules: [rule],
      adapters: ["native-json"],
    }),
    /country-scope/,
  );
  const output = invoke(
    ["run", "-", "--rules", path, "--adapter", "native-json"],
    JSON.stringify(sample),
  );
  assert.equal(output.status, 0, output.stderr);
  assert.equal(JSON.parse(output.stdout).results[0].ruleId, rule.id);
  const changed = await runCases([sample], {
    rules: [{ ...rule, assertion: "A revised contract statement" }],
    adapters: ["native-json"],
  });
  assert.notEqual(changed.rulesHash, report.rulesHash);
  const before = join(directory, "before.json"),
    after = join(directory, "after.json");
  await writeFile(before, JSON.stringify(report));
  await writeFile(after, JSON.stringify(changed));
  const diff = invoke(["diff", before, after, "--strict"]);
  assert.equal(diff.status, 1);
  assert.equal(JSON.parse(diff.stdout).rulesChanged, true);
  assert.deepEqual(JSON.parse(diff.stdout).changes, []);
});

test("legacy report rows remain comparable without rule metadata", async (t) => {
  const { directory } = await temporary(t);
  const report = await runCases([sample], {
    rules: [rule],
    adapters: ["native-json"],
  });
  const legacy = { ...report };
  delete legacy.rules;
  delete legacy.rulesHash;
  legacy.results = report.results.map(({ ruleId, ...row }) => row);
  const path = join(directory, "legacy.json");
  await writeFile(path, JSON.stringify(legacy));
  const result = invoke(["diff", path, path, "--strict"]);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).rulesChanged, false);
});
