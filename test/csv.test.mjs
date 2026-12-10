import { test } from "node:test";
import assert from "node:assert/strict";
import { getCases, runCases } from "bad-pattern-list";

const adapters = ["csv-parse", "papaparse"];
const cases = (await getCases()).filter((c) => c.domain === "csv");

test("CSV parsing preserves quoted boundaries and string values", async () => {
  const selected = cases.filter((c) => c.ruleId !== "csv.record-terminator");
  const report = await runCases(selected, { adapters });
  assert.equal(selected.length, 9);
  assert.equal(report.results.length, 18);
  assert.ok(report.results.every((r) => r.state === "match"));
  const nulls = report.results.find((r) => r.caseId === "csv.null-and-empty");
  assert.deepEqual(JSON.parse(nulls.outcome.value), [["NULL", "", "Null"]]);
});

test("CSV final terminator differences remain visible without deleting rows", async () => {
  const selected = cases.filter((c) => c.id === "csv.final-crlf");
  const report = await runCases(selected, { adapters });
  assert.deepEqual(
    report.results.map((r) => [r.adapter, r.state, r.outcome]),
    [
      ["csv-parse", "match", { kind: "value", value: '[["a","b"]]' }],
      ["papaparse", "mismatch", { kind: "value", value: '[["a","b"],[""]]' }],
    ],
  );
});

test("CSV parse errors cannot be published as successful partial data", async () => {
  const report = await runCases([{ ...cases[0], input: '"unclosed' }], {
    adapters,
  });
  assert.equal(report.results.length, 2);
  assert.ok(report.results.every((r) => r.state === "execution-error"));
});
