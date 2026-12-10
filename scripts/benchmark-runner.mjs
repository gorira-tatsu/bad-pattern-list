import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { cpus, loadavg, platform, arch } from "node:os";
import { fileURLToPath } from "node:url";
import { getCases, runCases } from "../dist/index.js";

const normalize = (report) =>
  report.results.map(({ durationMs, ...row }) => row);
if (process.argv[2] === "--sample") {
  const report = await runCases(await getCases(), {
    concurrency: Number(process.argv[3]),
  });
  process.stdout.write(JSON.stringify({ report, cpu: process.cpuUsage() }));
} else {
  const expected = JSON.parse(
    await readFile(new URL("../test/baseline.json", import.meta.url), "utf8"),
  );
  const samples = [];
  for (let iteration = 0; iteration < 5; iteration++) {
    for (const concurrency of [1, 2, 4]) {
      const started = performance.now();
      const child = spawnSync(
        process.execPath,
        [fileURLToPath(import.meta.url), "--sample", String(concurrency)],
        {
          encoding: "utf8",
          maxBuffer: 12 * 1024 * 1024,
        },
      );
      const elapsedMs = performance.now() - started;
      assert.equal(child.status, 0, child.stderr);
      const { report, cpu } = JSON.parse(child.stdout);
      assert.deepEqual(normalize(report), expected);
      assert.equal(report.summary["execution-error"], 0);
      const sample = {
        iteration: iteration + 1,
        concurrency,
        elapsedMs,
        cpuMs: (cpu.user + cpu.system) / 1000,
        comparisons: report.results.length,
        summary: report.summary,
        buildHash: report.buildHash,
        datasetHash: report.datasetHash,
        rulesHash: report.rulesHash,
      };
      samples.push(sample);
      process.stderr.write(JSON.stringify(sample) + "\n");
    }
  }
  for (const field of ["buildHash", "datasetHash", "rulesHash"])
    assert.equal(
      new Set(samples.map((sample) => sample[field])).size,
      1,
      field + " changed during measurement",
    );
  const summary = [1, 2, 4].map((concurrency) => {
    const values = samples
      .filter((s) => s.concurrency === concurrency)
      .map((s) => s.elapsedMs)
      .sort((a, b) => a - b);
    return {
      concurrency,
      runs: values.length,
      medianMs: values[2],
      minMs: values[0],
      maxMs: values.at(-1),
    };
  });
  const result = {
    generatedAt: new Date().toISOString(),
    environment: {
      node: process.version,
      platform: platform(),
      arch: arch(),
      cores: cpus().length,
      cpu: cpus()[0]?.model,
      loadAverage: loadavg(),
    },
    method:
      "Five alternating 1/2/4 runs in fresh Node processes. Entire process, bundled-case loading, worker execution, report construction and JSON output are timed. Every non-timing result must equal the reviewed baseline.",
    samples,
    summary,
  };
  const output = process.argv[2] ?? "report/runner-benchmark.json";
  await mkdir(new URL("../report/", import.meta.url), { recursive: true });
  await writeFile(output, JSON.stringify(result, null, 2) + "\n");
  process.stdout.write(JSON.stringify(summary, null, 2) + "\n");
}
