import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, cp, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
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
test("parallel timeouts produce a result for each selected case", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "bpl-timeout-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const file of ["dist", "rules", "package.json", "npm-shrinkwrap.json"])
    await cp(new URL("../" + file, import.meta.url), join(directory, file), {
      recursive: true,
    });
  await writeFile(
    join(directory, "dist/worker.js"),
    "setInterval(() => {}, 1000);\n",
  );
  const { runCases: runUnresponsiveWorker } = await import(
    pathToFileURL(join(directory, "dist/index.js")).href
  );
  const cases = (await getCases())
    .filter((c) => c.domain === "name")
    .slice(0, 3);
  const report = await runUnresponsiveWorker(cases, {
    adapters: ["native-json"],
    concurrency: 2,
    timeoutMs: 100,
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
