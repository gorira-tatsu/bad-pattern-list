import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parseCases, runCases, getRules, lintCases } from "bad-pattern-list";

const cases = parseCases(
  JSON.parse(
    await readFile(new URL("../cases/date-epoch.json", import.meta.url)),
  ),
);
const adapters = ["native-date", "temporal", "luxon"];

test("epoch conversion preserves exact values across signed and unsigned 32-bit second boundaries", async () => {
  assert.equal(cases.length, 10);
  assert.equal(lintCases(cases, await getRules()).length, 0);
  const report = await runCases(cases, { adapters });
  assert.equal(report.results.length, 30);
  assert.ok(report.results.every((r) => r.state === "match"));
  assert.equal(
    cases.find((c) => c.id === "date.epoch-2038-after").expected.value,
    2147483648000,
  );
  assert.equal(2147483648 | 0, -2147483648);
});

test("epoch conversion uses the explicit offset and rejects ambiguous local input", async () => {
  const base = cases.find((c) => c.id === "date.epoch-2038-after");
  const equivalent = {
    ...base,
    input: "2038-01-19T12:14:08+09:00",
    context: { timeZone: "America/New_York" },
  };
  const report = await runCases([equivalent], { adapters });
  assert.ok(report.results.every((r) => r.state === "match"));
  const ambiguous = await runCases(
    [{ ...base, input: "2038-01-19T03:14:08" }],
    { adapters },
  );
  assert.ok(ambiguous.results.every((r) => r.state === "execution-error"));
  const invalid = await runCases([{ ...base, input: "invalidTinstantZ" }], {
    adapters,
  });
  assert.ok(invalid.results.every((r) => r.state === "execution-error"));
  assert.throws(() =>
    parseCases([{ ...base, expected: { kind: "equals", value: true } }]),
  );
});
