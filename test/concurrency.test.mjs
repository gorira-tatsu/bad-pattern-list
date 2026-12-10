import { test } from "node:test";
import assert from "node:assert/strict";
import { getCases, runCases } from "../dist/index.js";

const withoutTiming = (report) =>
  report.results.map(({ durationMs, ...row }) => row);
test("bounded concurrency preserves case/adapter order and results", async () => {
  const cases = (await getCases())
    .filter((c) => c.domain === "name")
    .slice(0, 5);
  const serial = await runCases(cases, { concurrency: 1 });
  for (const concurrency of [2, 4, 16]) {
    const parallel = await runCases(cases, { concurrency });
    assert.deepEqual(withoutTiming(parallel), withoutTiming(serial));
    assert.equal(parallel.concurrency, concurrency);
    assert.equal(parallel.summary["execution-error"], 0);
  }
});
test("concurrency rejects unbounded or non-integer limits", async () => {
  const cases = (await getCases()).slice(0, 1);
  for (const concurrency of [0, 17, -1, 1.5, NaN, Infinity, "2", null])
    await assert.rejects(
      runCases(cases, { concurrency }),
      /Concurrency must be an integer between 1 and 16/,
    );
});
test("parallel timeouts produce a result for each selected case", async () => {
  const cases = (await getCases())
    .filter((c) => c.domain === "name")
    .slice(0, 3);
  const report = await runCases(cases, {
    adapters: ["native-json"],
    concurrency: 2,
    timeoutMs: 1,
  });
  assert.equal(report.results.length, cases.length);
  assert.ok(
    report.results.every(
      (row) => row.state === "execution-error" && row.outcome.kind === "error",
    ),
  );
  assert.deepEqual(
    report.results.map((row) => row.caseId),
    cases.map((c) => c.id),
  );
});
