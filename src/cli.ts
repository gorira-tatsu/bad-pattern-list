#!/usr/bin/env node
import { parseArgs } from "node:util";
import { readFile } from "node:fs/promises";
import { adapters } from "./adapters.js";
import {
  diagnostic,
  doctor,
  doctorMarkdown,
  unknownAdapter,
  UsageError,
} from "./diagnostics.js";
import {
  caseSchema,
  parseCases,
  type Case,
  expectationSchema,
} from "./schema.js";
import { decode, emit, hash, importCases, loadCases, readInput } from "./io.js";
import { markdown, parseReport, type Row, run } from "./runner.js";
import { getRules, lintCases } from "./rules.js";

const help = `bad-pattern-list (bpl)
Usage:
  bpl run [file|directory|-] [--domain phone|date|name|email] [--adapter ID,...]
  bpl probe [file|-] --domain phone|date|name|email [--operation OP]
  bpl validate [file|directory|-]
  bpl lint [file|directory|-] [--rules PATH] [--strict]
  bpl rules [--rules PATH] [--region CODE,...]
  bpl import <file|-> --into directory
  bpl template --domain phone|date|name|email
  bpl cases [--domain phone|date|name|email] [--format json|ndjson]
  bpl list
  bpl doctor [--adapter ID,...] [--format json|markdown] [--strict]
  bpl schema
  bpl diff <before.json> <after.json>

Options:
  --input-format json|ndjson|lines   Default json; lines is for probe only
  --format json|markdown|ndjson      Default json; run/probe output
  --output PATH                     Write atomically; stdout by default
  --case ID                         Select a single case (run/cases)
  --region CODE,...                 Select country metadata (run/cases/lint/rules)
  --include-global                  Also select general cases; requires --region
  --country CODE                    Probe phone context (e.g. GB)
  --time-zone ID                    Probe date context (default UTC)
  --operation OP                    Probe operation (see docs/CLI.md)
  --rules PATH                      Custom JSON rule registry (run/probe/lint/rules)
  --jobs N                          Concurrent isolated cases (1–16)
  --error-format json               Stable diagnostic codes and suggestions on stderr
  --timeout-ms N                    Per-case worker limit (default 3000)
  --strict                          Exit 1 for mismatch, unresolved, unsupported
  --help                            Show help

No input for run/validate means bundled cases. Use '-' explicitly for stdin.
probe accepts a JSON string/array, NDJSON strings, or literal lines.
Diagnostics go to stderr. Exit 2: invalid input or execution failure.
No network requests are made. Fetch data with curl -fsSL and use pipefail.
`;
function template(domain: string): Case {
  const common = {
    schemaVersion: 1,
    id: domain + ".new-case",
    title: "Describe the edge case",
    assumption: "Describe the mistaken assumption",
    rationale: "Explain the expected behavior with evidence",
    tags: [],
    countries: [],
    sources: [],
    provenance: {
      kind: "synthetic",
      license: "MIT",
      attribution: "Project-authored synthetic example",
    },
    expected: {
      kind: "unresolved",
      reason:
        "Add reviewed evidence and an expectation before asserting correctness",
    },
  };
  if (domain === "phone")
    return caseSchema.parse({
      ...common,
      domain,
      operation: "e164",
      input: "+442079460018",
      context: { country: "GB" },
    });
  if (domain === "date")
    return caseSchema.parse({
      ...common,
      domain,
      operation: "validate-date",
      input: "2024-02-29",
      context: { timeZone: "UTC" },
    });
  if (domain === "name")
    return caseSchema.parse({
      ...common,
      domain,
      operation: "preserve",
      input: "Example",
      context: { policy: "preserve-original" },
    });
  if (domain === "email")
    return caseSchema.parse({
      ...common,
      domain,
      operation: "validate-email",
      input: "user@example.com",
      context: { policy: "ascii-smtp-mailbox" },
    });
  throw new Error("Domain must be phone, date, name, or email");
}
async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    strict: true,
    options: {
      help: { type: "boolean" },
      strict: { type: "boolean" },
      domain: { type: "string" },
      case: { type: "string" },
      adapter: { type: "string" },
      format: { type: "string" },
      jobs: { type: "string" },
      "error-format": { type: "string" },
      "input-format": { type: "string" },
      output: { type: "string" },
      into: { type: "string" },
      rules: { type: "string" },
      country: { type: "string" },
      region: { type: "string" },
      "include-global": { type: "boolean" },
      "time-zone": { type: "string" },
      operation: { type: "string" },
      "timeout-ms": { type: "string" },
    },
  });
  const [command, path, after, ...extra] = positionals;
  if (values.help || !command) {
    process.stdout.write(help);
    return;
  }
  if (extra.length || (after && command !== "diff"))
    throw new Error("Unexpected positional argument");
  const allowed: Record<string, string[]> = {
    run: [
      "rules",
      "region",
      "include-global",
      "case",
      "domain",
      "adapter",
      "format",
      "input-format",
      "output",
      "timeout-ms",
      "jobs",
      "strict",
    ],
    probe: [
      "rules",
      "domain",
      "adapter",
      "format",
      "input-format",
      "output",
      "timeout-ms",
      "jobs",
      "strict",
      "country",
      "time-zone",
      "operation",
    ],
    cases: ["domain", "case", "format", "output", "region", "include-global"],
    validate: ["input-format", "output"],
    lint: [
      "rules",
      "input-format",
      "output",
      "format",
      "strict",
      "domain",
      "case",
      "region",
      "include-global",
    ],
    rules: ["rules", "output", "region", "include-global"],
    import: ["input-format", "into", "output"],
    template: ["domain", "output"],
    schema: ["output"],
    list: ["output"],
    doctor: ["adapter", "format", "output", "strict"],
    diff: ["output", "strict"],
  };
  if (values["error-format"] && values["error-format"] !== "json")
    throw new UsageError("BPL_INVALID_OPTION", "--error-format must be json", [
      "Use --error-format json, or omit the option for the legacy error object.",
    ]);
  if (!Object.hasOwn(allowed, command))
    throw new UsageError("BPL_UNKNOWN_COMMAND", "Unknown command: " + command, [
      "Choose a command: " + Object.keys(allowed).join(", "),
      "Run bpl --help for examples and options.",
    ]);
  for (const key of Object.keys(values))
    if (key !== "error-format" && !allowed[command]?.includes(key))
      throw new Error("Option --" + key + " is not supported by " + command);
  if (
    ["template", "schema", "list", "cases", "rules", "doctor"].includes(
      command,
    ) &&
    path
  )
    throw new Error("This command does not take a path");
  if (values["include-global"] && values.region === undefined)
    throw new Error("--include-global requires --region");
  const regions = values.region?.split(",");
  if (regions?.some((code) => !/^[A-Z]{2}$/.test(code)))
    throw new Error(
      "--region requires comma-separated two-letter uppercase codes",
    );
  if (values.rules === "-")
    throw new Error("--rules requires a JSON file path, not stdin");
  const json = (value: unknown) => JSON.stringify(value, null, 2) + "\n";
  if (command === "doctor") {
    if (values.format && !["json", "markdown"].includes(values.format))
      throw new Error("doctor format must be json or markdown");
    const report = await doctor(values.adapter?.split(","));
    await emit(
      values.format === "markdown" ? doctorMarkdown(report) : json(report),
      values.output,
    );
    if (values.strict && !report.ready) process.exitCode = 1;
    return;
  }
  if (command === "rules") {
    let rules = await getRules(values.rules);
    if (regions)
      rules = rules.filter(
        (rule) =>
          rule.scope.countries.some((code) => regions.includes(code)) ||
          (values["include-global"] && rule.scope.countries.length === 0),
      );
    if (!rules.length) throw new Error("No rules selected");
    await emit(json(rules), values.output);
    return;
  }
  if (command === "schema") {
    await emit(
      await readFile(
        new URL("../schema/case.schema.json", import.meta.url),
        "utf8",
      ),
      values.output,
    );
    return;
  }
  if (command === "template") {
    await emit(json(template(values.domain ?? "name")), values.output);
    return;
  }
  if (command === "list") {
    await emit(
      json(adapters.map(({ execute, ...metadata }) => metadata)),
      values.output,
    );
    return;
  }
  if (command === "diff") {
    if (!path || !after) throw new Error("diff requires two JSON reports");
    const beforeReport = parseReport(JSON.parse(await readInput(path)));
    const afterReport = parseReport(JSON.parse(await readInput(after)));
    const key = (row: Row) => row.caseId + "/" + row.adapter;
    const rows = (report: typeof beforeReport) => {
      const map = new Map<string, Row>();
      for (const row of report.results) {
        if (map.has(key(row))) throw new Error("Duplicate result: " + key(row));
        map.set(key(row), row);
      }
      return map;
    };
    const before = rows(beforeReport),
      next = rows(afterReport);
    const changes = [];
    for (const id of new Set([...before.keys(), ...next.keys()])) {
      const a = before.get(id),
        b = next.get(id);
      if (!a || !b)
        changes.push({
          id,
          kind: a ? "removed" : "added",
          before: a ?? null,
          after: b ?? null,
        });
      else if (a.caseHash !== b.caseHash || a.ruleId !== b.ruleId)
        changes.push({ id, kind: "case-changed", before: a, after: b });
      else if (
        hash([a.state, a.expected, a.outcome]) !==
        hash([b.state, b.expected, b.outcome])
      )
        changes.push({ id, kind: "behavior-changed", before: a, after: b });
    }
    const configurationChanged =
      hash(beforeReport.adapters) !== hash(afterReport.adapters);
    const environmentChanged =
      hash(beforeReport.environment) !== hash(afterReport.environment);
    const lockChanged = beforeReport.lockHash !== afterReport.lockHash;
    const buildChanged = beforeReport.buildHash !== afterReport.buildHash;
    const rulesChanged =
      beforeReport.rulesHash !== afterReport.rulesHash ||
      hash(beforeReport.rules) !== hash(afterReport.rules);
    await emit(
      json({
        configurationChanged,
        environmentChanged,
        lockChanged,
        buildChanged,
        rulesChanged,
        changes,
      }),
      values.output,
    );
    if (
      values.strict &&
      (changes.length ||
        configurationChanged ||
        environmentChanged ||
        lockChanged ||
        buildChanged ||
        rulesChanged)
    )
      process.exitCode = 1;
    return;
  }
  const inputFormat = values["input-format"] ?? "json";
  if (!["json", "ndjson", "lines"].includes(inputFormat))
    throw new Error("Unknown input format: " + inputFormat);
  let cases: Case[];
  if (command === "probe") {
    if (!values.domain) throw new Error("probe requires --domain");
    if (values.country && values.domain !== "phone")
      throw new Error("--country is only for phones");
    if (values["time-zone"] && values.domain !== "date")
      throw new Error("--time-zone is only for dates");
    const base = template(values.domain);
    const inputs = decode(await readInput(path ?? "-"), inputFormat);
    cases = parseCases(
      inputs.map((input, index) => ({
        ...base,
        id: base.domain + ".probe-" + (index + 1),
        title: "Unreviewed input " + (index + 1),
        operation: values.operation ?? base.operation,
        input,
        provenance: {
          kind: "imported",
          license: "UNREVIEWED",
          attribution:
            "User-supplied probe input; do not redistribute without review",
        },
        context:
          base.domain === "phone"
            ? { country: values.country }
            : base.domain === "date"
              ? { timeZone: values["time-zone"] ?? "UTC" }
              : base.context,
        expected: expectationSchema.parse({
          kind: "unresolved",
          reason: "Observation only; no expected result supplied",
        }),
      })),
    );
  } else {
    if (inputFormat === "lines")
      throw new Error("Raw lines are supported only by probe");
    cases = await loadCases(path, inputFormat);
  }
  if (command === "validate") {
    await emit(
      json({ valid: true, count: cases.length, ids: cases.map((c) => c.id) }),
      values.output,
    );
    return;
  }
  if (command === "import") {
    if (!path || !values.into)
      throw new Error(
        "import requires an input path (or -) and --into directory",
      );
    const count = await importCases(cases, values.into);
    await emit(
      json({ imported: count, directory: values.into }),
      values.output,
    );
    return;
  }
  if (values.domain) {
    if (!["phone", "date", "name", "email"].includes(values.domain))
      throw new Error("Unknown domain: " + values.domain);
    cases = cases.filter((c) => c.domain === values.domain);
  }
  if (regions)
    cases = cases.filter(
      (c) =>
        c.countries.some((code) => regions.includes(code)) ||
        (values["include-global"] && c.countries.length === 0),
    );
  if (values.case) cases = cases.filter((c) => c.id === values.case);
  if (!cases.length) throw new Error("No cases selected");
  if (command === "lint") {
    if (values.format && !["json", "markdown"].includes(values.format))
      throw new Error("lint format must be json or markdown");
    const rules = await getRules(values.rules);
    const findings = lintCases(cases, rules);
    const errors = findings.filter((f) => f.severity === "error").length;
    const warnings = findings.filter((f) => f.severity === "warning").length;
    const result = {
      valid: errors === 0,
      cases: cases.length,
      rules: rules.length,
      errors,
      warnings,
      findings,
    };
    const output =
      values.format === "markdown"
        ? [
            "# Case lint",
            "",
            `${cases.length} cases; ${errors} errors; ${warnings} warnings.`,
            "",
            "| Severity | Code | Case | Rule | Message |",
            "| --- | --- | --- | --- | --- |",
            ...findings.map(
              (f) =>
                `| ${f.severity} | ${f.code} | ${f.caseId} | ${f.ruleId ?? "unlinked"} | ${f.message} |`,
            ),
            "",
          ].join("\n")
        : json(result);
    await emit(output, values.output);
    if (errors || (values.strict && warnings)) process.exitCode = 1;
    return;
  }
  if (command === "cases") {
    if (values.format && !["json", "ndjson"].includes(values.format))
      throw new Error("cases format must be json or ndjson");
    await emit(
      values.format === "ndjson"
        ? cases.map((c) => JSON.stringify(c)).join("\n") + "\n"
        : json(cases),
      values.output,
    );
    return;
  }
  const format = values.format ?? "json";
  if (!["json", "markdown", "ndjson"].includes(format))
    throw new Error("Unknown output format: " + format);
  const timeout = Number(values["timeout-ms"] ?? 3000);
  if (!Number.isInteger(timeout) || timeout < 1 || timeout > 60000)
    throw new Error("Timeout must be an integer between 1 and 60000 ms");
  const ids = values.adapter ? [...new Set(values.adapter.split(","))] : [];
  for (const id of ids)
    if (!adapters.some((adapter) => adapter.id === id))
      throw unknownAdapter(id);
  const jobs = values.jobs === undefined ? undefined : Number(values.jobs);
  if (jobs !== undefined && (!Number.isInteger(jobs) || jobs < 1 || jobs > 16))
    throw new UsageError(
      "BPL_INVALID_OPTION",
      "--jobs must be an integer between 1 and 16",
      [
        "Use --jobs 1 for sequential execution, or omit --jobs for the default.",
      ],
    );
  const report = await run(
    cases,
    ids,
    timeout,
    values.rules === undefined ? undefined : await getRules(values.rules),
    jobs,
  );
  const { results, ...metadata } = report;
  const output =
    format === "markdown"
      ? markdown(report)
      : format === "ndjson"
        ? [
            JSON.stringify({ kind: "metadata", ...metadata }),
            ...results.map((row) => JSON.stringify({ kind: "result", ...row })),
          ].join("\n") + "\n"
        : json(report);
  await emit(output, values.output);
  if (values["error-format"] === "json") {
    const missing = report.adapters.filter(
      (adapter) => adapter.availability === "missing",
    );
    if (missing.length) {
      const availability = await doctor(missing.map((adapter) => adapter.id));
      process.stderr.write(
        JSON.stringify({
          code: "BPL_MISSING_PACKAGE",
          message:
            "Optional comparison packages are missing; affected results are unsupported.",
          suggestions: [
            ...new Set(
              availability.adapters.flatMap((adapter) =>
                adapter.installCommand ? [adapter.installCommand] : [],
              ),
            ),
          ],
        }) + "\n",
      );
    }
  }
  if (report.results.some((r) => r.state === "execution-error"))
    process.exitCode = 2;
  else if (values.strict && report.results.some((r) => r.state !== "match"))
    process.exitCode = 1;
}
process.stdout.on("error", (error) => {
  if ("code" in error && error.code === "EPIPE") process.exit(0);
  throw error;
});
main().catch((error) => {
  const args = process.argv.slice(2);
  const structured =
    args.includes("--error-format=json") ||
    args.some(
      (arg, index) => arg === "--error-format" && args[index + 1] === "json",
    );
  process.stderr.write(
    JSON.stringify(
      structured
        ? diagnostic(error)
        : {
            error: error instanceof Error ? error.message : String(error),
          },
    ) + "\n",
  );
  process.exitCode = 2;
});
