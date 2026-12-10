import { test } from "node:test";
import assert from "node:assert/strict";
import { getCases, runCases } from "bad-pattern-list";

const cases = (await getCases()).filter((c) => c.domain === "decimal");

test("decimal string arithmetic preserves reviewed exact sums and rounding modes", async () => {
  const report = await runCases(cases, { adapters: ["decimal-js"] });
  assert.equal(report.results.length, 18);
  assert.ok(report.results.every((r) => r.state === "match"));
});

test("native Number differences remain visible and unsupported rounding is explicit", async () => {
  const selected = cases.filter((c) =>
    [
      "decimal.add-tenths",
      "decimal.add-integer-cancellation",
      "decimal.round-negative-half-up",
      "decimal.round-even-lower",
      "decimal.round-negative-truncate",
    ].includes(c.id),
  );
  const report = await runCases(selected, { adapters: ["native-number"] });
  assert.deepEqual(
    report.results.map((r) => [r.caseId, r.state]),
    [
      ["decimal.add-tenths", "mismatch"],
      ["decimal.add-integer-cancellation", "mismatch"],
      ["decimal.round-negative-half-up", "match"],
      ["decimal.round-even-lower", "unsupported"],
      ["decimal.round-negative-truncate", "unsupported"],
    ],
  );
});

test("decimal adapters reject invalid text and trailing newlines without coercion", async () => {
  const base = cases.find((c) => c.operation === "decimal-add");
  for (const changes of [
    { input: "NaN" },
    { input: "1\n" },
    { context: { operand: "1\n" } },
  ]) {
    const report = await runCases([{ ...base, ...changes }], {
      adapters: ["native-number", "decimal-js"],
    });
    assert.equal(report.results.length, 2);
    assert.ok(report.results.every((r) => r.state === "execution-error"));
    assert.ok(
      report.results.every(
        (r) =>
          r.outcome.kind === "error" &&
          r.outcome.message.includes("plain decimal string"),
      ),
    );
  }
});
