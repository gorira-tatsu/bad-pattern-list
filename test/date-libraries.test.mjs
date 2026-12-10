import { test } from "node:test";
import assert from "node:assert/strict";
import { getCases, runCases } from "bad-pattern-list";

const adapters = ["dayjs", "date-fns"];
const cases = await getCases();

test("optional date parsers preserve invalid dates and the observed year-zero difference", async () => {
  const selected = cases.filter((c) =>
    [
      "date.leap-2024",
      "date.not-leap-2023",
      "date.boundary-day-zero",
      "date.boundary-feb-30",
      "date.boundary-year-0000",
    ].includes(c.id),
  );
  const report = await runCases(selected, { adapters });
  assert.equal(report.results.length, 10);
  assert.deepEqual(
    report.results
      .filter((r) => r.state !== "match")
      .map((r) => [r.caseId, r.adapter, r.state, r.outcome]),
    [
      [
        "date.boundary-year-0000",
        "dayjs",
        "mismatch",
        { kind: "value", value: false },
      ],
    ],
  );
});

test("optional date parsers preserve epoch boundaries and require explicit offsets", async () => {
  const epoch = cases.filter((c) => c.operation === "epoch-milliseconds");
  const report = await runCases(epoch, { adapters });
  assert.equal(report.results.length, 20);
  assert.ok(report.results.every((r) => r.state === "match"));
  const base = epoch.find((c) => c.id === "date.epoch-2038-after");
  const equivalent = await runCases(
    [{ ...base, input: "2038-01-19T12:14:08+09:00" }],
    { adapters },
  );
  assert.ok(equivalent.results.every((r) => r.state === "match"));
  const ambiguous = await runCases(
    [{ ...base, input: "2038-01-19T03:14:08" }],
    { adapters },
  );
  assert.ok(ambiguous.results.every((r) => r.state === "execution-error"));
});

test("unimplemented timezone arithmetic remains unsupported instead of borrowing another library", async () => {
  const c = cases.find(
    (c) => c.operation === "calendar-day-hours" && c.context.timeZone !== "UTC",
  );
  const report = await runCases([c], { adapters });
  assert.equal(report.results.length, 2);
  assert.ok(report.results.every((r) => r.state === "unsupported"));
  assert.ok(
    report.results.every((r) => r.outcome.reason.includes("not implemented")),
  );
});
