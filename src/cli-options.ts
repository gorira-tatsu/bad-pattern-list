import { parseArgs } from "node:util";
import { UsageError } from "./diagnostics.js";

export const help = `bad-pattern-list (bpl)
Usage:
  bpl run [file|directory|-] [--domain phone|date|name|email|json|decimal|identifier|csv] [--adapter ID,...]
  bpl probe [file|-] --domain phone|date|name|email|json|decimal|identifier|csv [--operation OP]
  bpl validate [file|directory|-]
  bpl lint [file|directory|-] [--rules PATH] [--strict]
  bpl rules [--rules PATH] [--region CODE,...]
  bpl import <file|-> --into directory
  bpl template --domain phone|date|name|email|json|decimal|identifier|csv
  bpl cases [--domain phone|date|name|email|json|decimal|identifier|csv] [--format json|ndjson]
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
export function parseCommand(args: string[]) {
  const { values, positionals } = parseArgs({
    args,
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
    return { help: true as const };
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
  return { help: false as const, command, path, after, values, regions };
}

export type Command = Exclude<ReturnType<typeof parseCommand>, { help: true }>;
