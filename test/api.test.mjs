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

test("literal Null strings remain distinct from null, missing input, and empty strings", async () => {
  const base = (await getCases()).find((c) => c.id === "name.mononym");
  for (const input of ["Null", "NULL", "undefined", ""]) {
    const c = parseCases([
      { ...base, input, expected: { kind: "equals", value: input } },
    ])[0];
    const r = await runCases([c], { adapters: ["native-json"] });
    assert.equal(r.results[0].outcome.value, input);
  }
  assert.throws(() => parseCases([{ ...base, input: null }]), /invalid string/);
  const { input, ...missing } = base;
  assert.throws(() => parseCases([missing]), /invalid string/);
});

test("lightweight subpaths load data and validate without the execution API", async () => {
  const data = await import("bad-pattern-list/data");
  const validation = await import("bad-pattern-list/validation");
  assert.deepEqual(Object.keys(data).sort(), ["getCases", "getRules"]);
  assert.deepEqual(Object.keys(validation).sort(), [
    "caseSchema",
    "lintCases",
    "parseCases",
    "parseRules",
  ]);
  const cases = await data.getCases();
  const rules = await data.getRules();
  assert.deepEqual(validation.parseCases(cases), cases);
  assert.deepEqual(validation.parseRules(rules), rules);
  assert.deepEqual(validation.lintCases(cases, rules), []);
  assert.equal(validation.caseSchema.safeParse(cases[0]).success, true);
});

test("validation has no transitive Node or external runtime imports", async () => {
  const { readFile } = await import("node:fs/promises");
  const visited = new Set();
  async function inspect(url) {
    if (visited.has(url.href)) return;
    visited.add(url.href);
    const source = await readFile(url, "utf8");
    for (const match of source.matchAll(
      /(?:from\s*|import\s*\(\s*|import\s*)["']([^"']+)["']/g,
    )) {
      const specifier = match[1];
      assert.ok(
        specifier.startsWith("./") || specifier.startsWith("../"),
        `${url.pathname} imports ${specifier}`,
      );
      await inspect(new URL(specifier, url));
    }
  }
  await inspect(new URL(import.meta.resolve("bad-pattern-list/validation")));
  assert.ok(visited.size > 1);
});
