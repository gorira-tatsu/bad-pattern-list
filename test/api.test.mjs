import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { getCases, runCases, parseCases } from "bad-pattern-list";

test("the public ESM API loads cases and runs a filtered collection", async () => {
  const cases = await getCases();
  const selected = cases.filter((c) => c.id === "name.mononym");
  assert.equal(selected.length, 1);
  const report = await runCases(selected, { adapters: ["native-json"] });
  assert.equal(report.results[0].state, "match");
  const second = await getCases();
  cases[0].title = "Changed by consumer";
  assert.notEqual(second[0].title, cases[0].title);
});

test("public execution validates input, adapter IDs, and worker timeout", async () => {
  const cases = (await getCases()).filter((c) => c.id === "name.mononym");
  for (const timeoutMs of [0, -1, 60001, Infinity, 0.5])
    await assert.rejects(runCases(cases, { timeoutMs }), /Timeout/);
  await assert.rejects(runCases([], {}), /between 1 and 1000/);
  await assert.rejects(
    runCases(cases, { adapters: ["unknown"] }),
    /Unknown adapter/,
  );
  await assert.rejects(runCases(cases, { adapters: "native-json" }), /array/);
});

test("case input length boundary counts UTF-16 code units", async () => {
  const base = (await getCases()).find((c) => c.id === "name.mononym");
  for (const input of ["x".repeat(16383), "x".repeat(16384), "𠮷".repeat(8192)])
    assert.equal(parseCases([{ ...base, input }])[0].input, input);
  for (const input of ["x".repeat(16385), "𠮷".repeat(8192) + "x"])
    assert.throws(
      () => parseCases([{ ...base, input }]),
      /invalid string or length/,
    );
});

test("public API workers run when imported from module eval and stdin", () => {
  const code = `import { getCases, runCases } from 'bad-pattern-list';
const report = await runCases((await getCases()).filter(c => c.id === 'name.mononym'), { adapters: ['native-json'] });
if (report.results[0].state !== 'match') throw new Error(JSON.stringify(report.results));`;
  for (const args of [
    ["--input-type=module", "-e", code],
    ["--input-type", "module"],
  ])
    execFileSync(process.execPath, args, { input: code, encoding: "utf8" });
});
