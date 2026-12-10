#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { adapters } from "./adapters.js";
import {
  diagnostic,
  doctor,
  doctorMarkdown,
  unknownAdapter,
  UsageError,
} from "./diagnostics.js";
import { emit, importCases } from "./io.js";
import { markdown, run } from "./runner.js";
import { getRules, lintCases } from "./rules.js";
import { help, parseCommand } from "./cli-options.js";
import { loadCommandCases, selectCases, template } from "./cli-cases.js";
import { compareReports, hasReportChanges } from "./cli-diff.js";

async function main() {
  const options = parseCommand(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(help);
    return;
  }
  const { command, path, after, values, regions } = options;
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
    const result = await compareReports(path, after);
    await emit(json(result), values.output);
    if (values.strict && hasReportChanges(result)) process.exitCode = 1;
    return;
  }
  let cases = await loadCommandCases(options);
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
  cases = selectCases(cases, options);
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
