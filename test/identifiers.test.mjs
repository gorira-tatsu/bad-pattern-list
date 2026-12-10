import { test } from "node:test";
import assert from "node:assert/strict";
import { getCases, runCases } from "bad-pattern-list";

const cases = (await getCases()).filter((c) => c.domain === "identifier");

test("offline identifier arithmetic reproduces official examples and boundary expectations", async () => {
  assert.equal(cases.length, 18);
  const report = await runCases(cases, { adapters: ["native-identifier"] });
  assert.ok(report.results.every((r) => r.state === "match"));
  assert.equal(report.results.length, 18);
});

test("parse-lei keeps normalization, reserved-position, and check-pair differences visible", async () => {
  const report = await runCases(cases, { adapters: ["parse-lei"] });
  assert.equal(report.summary["execution-error"], 0);
  assert.deepEqual(
    report.results.filter((r) => r.state === "mismatch").map((r) => r.caseId),
    [
      "identifier.lei-lowercase",
      "identifier.lei-padded",
      "identifier.lei-reserved-position",
      "identifier.lei-check-99",
    ],
  );
  assert.equal(
    report.results.filter((r) => r.state === "unsupported").length,
    8,
  );
});

test("native identifier checks reject a trailing line terminator", async () => {
  const selected = cases
    .filter((c) =>
      [
        "identifier.lei-official-example",
        "identifier.jp-official-example",
      ].includes(c.id),
    )
    .map((c) => ({
      ...c,
      input: c.input + "\n",
      expected: { kind: "equals", value: false },
    }));
  const report = await runCases(selected, { adapters: ["native-identifier"] });
  assert.equal(report.results.length, 2);
  assert.ok(report.results.every((r) => r.state === "match"));
});
