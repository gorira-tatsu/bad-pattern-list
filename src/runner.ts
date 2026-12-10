import { Worker } from "node:worker_threads";
import { availableParallelism } from "node:os";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import {
  execFileSync,
  type ExecFileSyncOptionsWithStringEncoding,
} from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { adapters } from "./adapters.js";
import {
  expectationSchema,
  object,
  string,
  array,
  choice,
  outcomeSchema,
  type Case,
  type Outcome,
} from "./schema.js";
import { hash } from "./io.js";
import { getRules, lintCases, parseRules, type Rule } from "./rules.js";

export const states = [
  "match",
  "mismatch",
  "unsupported",
  "execution-error",
  "unresolved",
] as const;
export type Row = {
  caseId: string;
  ruleId: string | null;
  caseHash: string;
  adapter: string;
  state: (typeof states)[number];
  expected: Case["expected"];
  outcome: Outcome;
  durationMs: number;
};
function parseRow(value: unknown): Row {
  const v = object(value);
  if (
    typeof v.durationMs !== "number" ||
    !Number.isFinite(v.durationMs) ||
    v.durationMs < 0
  )
    throw new Error("Invalid durationMs");
  return {
    caseId: string(v.caseId, "caseId", 1),
    ruleId:
      v.ruleId === undefined || v.ruleId === null
        ? null
        : string(v.ruleId, "ruleId", 1),
    caseHash: string(v.caseHash, "caseHash", 1),
    adapter: string(v.adapter, "adapter", 1),
    state: choice(v.state, states, "state"),
    expected: expectationSchema.parse(v.expected),
    outcome: outcomeSchema.parse(v.outcome),
    durationMs: v.durationMs,
  };
}
export function parseReport(value: unknown) {
  const v = object(value);
  if (v.schemaVersion !== 1)
    throw new Error("Unsupported report schemaVersion");
  const environment = Object.fromEntries(
    Object.entries(object(v.environment)).map(([k, v]) => [
      k,
      string(v, "environment value"),
    ]),
  );
  return {
    environment,
    rulesHash:
      v.rulesHash === undefined ? null : string(v.rulesHash, "rulesHash"),
    rules: v.rules === undefined ? [] : parseRules(v.rules),
    lockHash: string(v.lockHash, "lockHash"),
    buildHash: string(v.buildHash, "buildHash"),
    adapters: array(v.adapters, "adapters", 100).map((value) => {
      const a = object(value);
      return {
        id: string(a.id, "adapter.id"),
        version: string(a.version, "adapter.version"),
        settings: string(a.settings, "adapter.settings"),
      };
    }),
    results: array(v.results, "results", 10000).map(parseRow),
  };
}
export async function installedPackage(name: string) {
  let entry: string;
  try {
    entry = createRequire(import.meta.url).resolve(name);
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "MODULE_NOT_FOUND"
    )
      return null;
    throw error;
  }
  let directory = dirname(entry);
  while (dirname(directory) !== directory) {
    try {
      const data = object(
        JSON.parse(await readFile(join(directory, "package.json"), "utf8")),
      );
      if (data.name === name)
        return {
          name,
          version: string(data.version, "package.version", 1),
          license:
            typeof data.license === "string" ? data.license : "see upstream",
        };
    } catch (error) {
      if (
        !(error instanceof Error) ||
        !("code" in error) ||
        error.code !== "ENOENT"
      )
        throw error;
    }
    directory = dirname(directory);
  }
  throw new Error("Cannot identify installed package: " + name);
}
export function classify(
  expected: Case["expected"],
  outcome: Outcome,
): Row["state"] {
  if (outcome.kind === "unsupported") return "unsupported";
  if (outcome.kind === "error") return "execution-error";
  if (expected.kind === "unresolved") return "unresolved";
  return Object.is(expected.value, outcome.value) ? "match" : "mismatch";
}
export function execute(
  test: Case,
  adapter: string,
  timeoutMs: number,
): Promise<Outcome> {
  return new Promise((resolve) => {
    const worker = new Worker(new URL("./worker.js", import.meta.url), {
      workerData: { test, adapter },
      execArgv: [],
      resourceLimits: {
        maxOldGenerationSizeMb: 128,
        maxYoungGenerationSizeMb: 32,
        stackSizeMb: 4,
      },
      stdout: true,
      stderr: true,
    });
    let done = false;
    let outputBytes = 0;
    const finish = (outcome: Outcome) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      void worker.terminate().then(
        () => resolve(outcome),
        () => resolve(outcome),
      );
    };
    const timer = setTimeout(
      () =>
        finish({
          kind: "error",
          message: "Execution exceeded " + timeoutMs + " ms",
        }),
      timeoutMs,
    );
    for (const stream of [worker.stdout, worker.stderr])
      stream.on("data", (chunk: Buffer) => {
        outputBytes += chunk.length;
        if (outputBytes > 65536)
          finish({ kind: "error", message: "Adapter output exceeded 64 KiB" });
      });
    worker.once("message", (value: unknown) => {
      const parsed = outcomeSchema.safeParse(value);
      finish(
        parsed.success
          ? parsed.data
          : { kind: "error", message: "Invalid adapter response" },
      );
    });
    worker.once("error", (error) =>
      finish({
        kind: "error",
        message: error instanceof Error ? error.message : String(error),
      }),
    );
    worker.once("exit", (code) => {
      if (!done)
        finish({
          kind: "error",
          message: "Worker exited without a result (" + code + ")",
        });
    });
  });
}
export async function run(
  cases: Case[],
  ids: string[],
  timeoutMs: number,
  registry?: Rule[],
  concurrency = Math.min(4, availableParallelism()),
) {
  if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 16)
    throw new Error("Concurrency must be an integer between 1 and 16");
  const rules =
    registry === undefined ? await getRules() : parseRules(registry);
  const errors = lintCases(cases, rules).filter(
    (finding) => finding.severity === "error",
  );
  if (errors.length)
    throw new Error(
      errors.map((f) => `${f.caseId}: ${f.code}: ${f.message}`).join("; "),
    );
  const selectedRules = rules.filter((rule) =>
    cases.some((c) => c.ruleId === rule.id),
  );
  const lock = await readFile(
    new URL("../npm-shrinkwrap.json", import.meta.url),
    "utf8",
  );
  const packages = object(object(JSON.parse(lock)).packages);
  const inventory = await Promise.all(
    adapters.map(async (a) => {
      const installed = a.package ? await installedPackage(a.package) : null;
      const locked =
        a.package && packages["node_modules/" + a.package]
          ? string(
              object(packages["node_modules/" + a.package]).version,
              "lock version",
            )
          : null;
      return {
        id: a.id,
        domain: a.domain,
        package: a.package,
        version: a.package
          ? (installed?.version ?? "not-installed")
          : process.version,
        license: a.package
          ? (installed?.license ?? "see upstream")
          : "Node.js license",
        settings: a.settings,
        lineage: a.lineage,
        availability: a.package
          ? installed
            ? "installed"
            : "missing"
          : "built-in",
        lockVersion: locked ?? null,
        lockMatches:
          a.package && installed ? installed.version === locked : null,
      };
    }),
  );
  const versions = ids.length
    ? ids.map((id) => {
        const a = inventory.find((a) => a.id === id);
        if (!a) throw new Error("Unknown adapter: " + id);
        return a;
      })
    : inventory.filter(
        (a) =>
          cases.some((test) => test.domain === a.domain) &&
          (a.availability !== "missing" ||
            !inventory.some(
              (other) =>
                other.domain === a.domain && other.availability !== "missing",
            )),
      );
  const selected = versions;
  let revision = "unavailable";
  let dirty = false;
  try {
    const options = {
      cwd: new URL("../", import.meta.url),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    } satisfies ExecFileSyncOptionsWithStringEncoding;
    const root = execFileSync(
      "git",
      ["rev-parse", "--show-toplevel"],
      options,
    ).trim();
    if (
      root === fileURLToPath(new URL("../", import.meta.url)).replace(/\/$/, "")
    ) {
      revision = execFileSync("git", ["rev-parse", "HEAD"], options).trim();
      dirty =
        execFileSync("git", ["status", "--porcelain"], options).trim().length >
        0;
    }
  } catch {}
  const tasks = cases.flatMap((test) =>
    selected
      .filter((adapter) => ids.length || adapter.domain === test.domain)
      .map((adapter) => ({ test, adapter })),
  );
  const rows: Row[] = new Array(tasks.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, tasks.length) }, async () => {
      while (next < tasks.length) {
        const index = next++;
        const task = tasks[index];
        if (!task) break;
        const { test, adapter } = task;
        const started = performance.now();
        const outcome =
          adapter.domain === test.domain
            ? adapter.availability === "missing"
              ? ({
                  kind: "unsupported",
                  reason:
                    "Optional comparison package is not installed: " +
                    adapter.package,
                } satisfies Outcome)
              : await execute(test, adapter.id, timeoutMs)
            : ({
                kind: "unsupported",
                reason: "Adapter domain differs from case domain",
              } satisfies Outcome);
        rows[index] = {
          caseId: test.id,
          ruleId: test.ruleId ?? null,
          caseHash: hash(test),
          adapter: adapter.id,
          state: classify(test.expected, outcome),
          expected: test.expected,
          outcome,
          durationMs: Math.round(performance.now() - started),
        };
      }
    }),
  );
  return {
    schemaVersion: 1,
    concurrency,
    generatedAt: new Date().toISOString(),
    environment: {
      node: process.version,
      executableSha256: createHash("sha256")
        .update(await readFile(process.execPath))
        .digest("hex"),
      platform: String(process.platform),
      arch: String(process.arch),
      icu: process.versions.icu,
      tz: process.versions.tz,
      locale: Intl.DateTimeFormat().resolvedOptions().locale,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    revision,
    dirty,
    buildHash: hash(
      await Promise.all(
        [
          "cli",
          "cli-options",
          "cli-cases",
          "cli-diff",
          "schema",
          "adapters",
          "adapters-json",
          "adapters-csv",
          "adapters-decimal",
          "adapters-identifier",
          "worker",
          "runner",
          "io",
          "index",
          "rules",
          "data",
          "validation",
          "rule-validation",
          "diagnostics",
        ].map((file) =>
          readFile(new URL("./" + file + ".js", import.meta.url), "utf8"),
        ),
      ),
    ),
    lockHash: hash(lock),
    datasetHash: hash(cases),
    rulesHash: hash(selectedRules),
    rules: selectedRules,
    timeoutMs,
    adapters: versions,
    summary: Object.fromEntries(
      states.map((state) => [
        state,
        rows.filter((r) => r.state === state).length,
      ]),
    ),
    cases,
    results: rows,
  };
}
export type Report = Awaited<ReturnType<typeof run>>;
export function markdown(report: Report): string {
  const cell = (value: unknown) =>
    JSON.stringify(value).replace(
      /[|<>\r\n]/g,
      (c) =>
        ({ "|": "&#124;", "<": "&lt;", ">": "&gt;", "\r": "\\r", "\n": "\\n" })[
          c
        ] ?? c,
    );
  return (
    [
      "# Library comparison",
      "",
      "Generated: " + report.generatedAt,
      "",
      "Runtime: " +
        report.environment.node +
        "; ICU " +
        report.environment.icu +
        "; tzdata " +
        report.environment.tz,
      "Dataset SHA-256: " + report.datasetHash,
      "Rules SHA-256: " + report.rulesHash,
      "Lock SHA-256: " + report.lockHash,
      "Build SHA-256: " + report.buildHash,
      "Source revision: " +
        report.revision +
        (report.dirty ? " (working tree modified)" : ""),
      "",
      "Counts: " + cell(report.summary),
      "",
      "Names compare explicit string-preservation policies, not name validity. No global accuracy score is implied.",
      "",
      "| Adapter | Version | Settings |",
      "| --- | --- | --- |",
      ...report.adapters.map(
        (a) =>
          "| " + a.id + " | " + a.version + " | " + cell(a.settings) + " |",
      ),
      "",
      "| Case | Rule | Adapter | State | Expected | Actual / reason |",
      "| --- | --- | --- | --- | --- | --- |",
      ...report.results.map(
        (r) =>
          "| " +
          r.caseId +
          " | " +
          (r.ruleId ?? "unlinked") +
          " | " +
          r.adapter +
          " | " +
          r.state +
          " | " +
          cell(r.expected) +
          " | " +
          cell(r.outcome) +
          " |",
      ),
      "",
      "## Case evidence",
      "",
      ...report.cases.flatMap((c) => [
        "### " + c.id,
        "",
        c.title,
        "",
        c.rationale,
        "",
        ...c.sources.map(
          (s) =>
            "- [" +
            s.kind +
            "] " +
            s.url +
            " — " +
            s.section +
            " (accessed " +
            s.accessed +
            "): " +
            s.note,
        ),
        "",
      ]),
    ].join("\n") + "\n"
  );
}
