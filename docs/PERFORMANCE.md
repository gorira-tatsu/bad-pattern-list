# Execution performance

The runner uses bounded concurrency without reusing worker state. Every case/adapter pair still gets a fresh worker, its own timeout, output limit, and heap limits. Results remain in case/adapter order.

The default is the smaller of 4 and Node's available parallelism. Set `--jobs 1` for serial execution, or choose 1–16 jobs. The API equivalent is `runCases(cases, { concurrency: 2 })`. Queue time is excluded from per-worker timeout accounting. The report records the actual concurrency.

More jobs use more CPU and memory. Four workers can each reach their configured 128 MiB old-generation and 32 MiB young-generation heap limits; native allocations are additional. Use fewer jobs on constrained hosts. A higher job count is not automatically faster.

## Measured result

Four jobs were faster than one on this machine. The median end-to-end time fell from **6.619 s to 2.044 s**, with all outputs unchanged. This is a result for the recorded corpus and environment, not a general speed guarantee.

Measured December 10, 2026 on Apple M5, 10 logical cores, macOS arm64, Node.js v24.22.1. This snapshot contained **146 cases and 376 comparisons**, before the later epoch-boundary additions. Each sample produced 335 matches, 6 documented mismatches, 35 unsupported results, and no execution errors.

| Jobs | Median of 5 runs | Range |
| ---: | ---: | ---: |
| 1 | 6.619 s | 6.592–6.992 s |
| 2 | 3.488 s | 3.456–3.556 s |
| 4 | 2.044 s | 1.916–2.370 s |

Each sample started a fresh Node process. Measurements include process startup, loading bundled cases, running every comparison, constructing the report, and serializing JSON. The harness alternated 1, 2, and 4 jobs five times. It compared every non-timing result to the reviewed baseline; it did not discard mismatches or unsupported cases. Filesystem caches were not flushed.

| Jobs | Individual elapsed seconds, in run order |
| ---: | --- |
| 1 | 6.610 / 6.992 / 6.686 / 6.619 / 6.592 |
| 2 | 3.490 / 3.556 / 3.488 / 3.456 / 3.465 |
| 4 | 1.916 / 2.044 / 2.048 / 2.024 / 2.370 |

The machine was in ordinary desktop use. Initial load averages were 4.85 / 4.41 / 4.19, with media analysis and window rendering active. Other project tests were paused for the successful measurement series. Load averages at its end were 15.20 / 11.09 / 7.05, including the benchmark's own worker activity. An earlier exploratory series encountered one 3-second worker timeout and was rejected rather than included in these statistics. A subsequent standalone check and all 15 measured samples completed without execution errors.

## What limits performance

Starting a fresh worker and loading its modules for every comparison costs much more than these small adapter operations. A separate diagnostic invoked all 376 adapter operations in one process and checked the same outputs in about 94 ms; that path omits isolation and report construction, so it is not a supported fast mode or an end-to-end benchmark. Its CPU profile contained module compilation/loading and Temporal initialization. Process CPU counters in the actual isolated runs increased as concurrency rose, while wall time fell. Concurrency overlaps worker initialization and execution; it does not remove their cost.

Workers remain isolated because reusing library state across cases would change the test contract. The selected default caps parallelism at four instead of creating one worker for every pending case. This keeps resource use bounded and avoids a new scheduler dependency.

Snapshot identifiers:

- Build SHA-256: `58584ee4e0ae32bf32b0017f480e03347d31fdd4b26e9218d77ed3474da02596`
- Dataset SHA-256: `436255855ca01281299903169ac665fc80ebf238d1cab0a9bf16a8f78fa27c4e`
- Rules SHA-256: `0db9e9e5cc6dd010445b8fd9b5e8ae12b45ef973bac0578221b5375e387a3fbb`

[Recorded samples and environment](comparisons/performance.json) are available as JSON.

## Reproduce on the current corpus

```sh
npm ci
npm run build
node scripts/benchmark-runner.mjs
```

The command runs five samples each at 1, 2, and 4 jobs, verifies every result against `test/baseline.json`, and writes timings, CPU counters, environment, counts, and hashes to `report/runner-benchmark.json`. It fails if a result changes or a worker errors. Review a changed baseline separately before measuring. Newer cases, package versions, hardware, or background load will produce different timings.
