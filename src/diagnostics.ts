import { readFile } from "node:fs/promises";
import { adapters } from "./adapters.js";
import { installedPackage } from "./runner.js";

export class UsageError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly suggestions: string[],
  ) {
    super(message);
  }
}

export function diagnostic(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  if (error instanceof UsageError)
    return { code: error.code, message, suggestions: error.suggestions };
  const nodeCode = error instanceof Error && "code" in error ? error.code : "";
  if (typeof nodeCode === "string" && nodeCode.startsWith("ERR_PARSE_ARGS"))
    return {
      code: "BPL_INVALID_OPTION",
      message,
      suggestions: ["Run bpl --help to see supported commands and options."],
    };
  if (nodeCode === "ENOENT")
    return {
      code: "BPL_FILE_NOT_FOUND",
      message,
      suggestions: ["Check the path, or use '-' explicitly to read stdin."],
    };
  if (error instanceof SyntaxError)
    return {
      code: "BPL_INVALID_JSON",
      message,
      suggestions: [
        "Provide valid JSON, or use --input-format ndjson for one JSON value per line.",
        "For raw text, use bpl probe - --domain name --input-format lines.",
      ],
    };
  return {
    code: "BPL_INVALID_INPUT",
    message,
    suggestions: [
      "Run bpl --help for command options, or bpl template --domain name for a case example.",
    ],
  };
}

export async function doctor(ids: string[] = []) {
  for (const id of ids)
    if (!adapters.some((adapter) => adapter.id === id))
      throw unknownAdapter(id);
  const lock: {
    packages: Record<string, { version?: string }>;
  } = JSON.parse(
    await readFile(new URL("../npm-shrinkwrap.json", import.meta.url), "utf8"),
  );
  const selected = adapters.filter(
    (adapter) => !ids.length || ids.includes(adapter.id),
  );
  const packages = new Map(
    await Promise.all(
      [
        ...new Set(
          selected.flatMap((adapter) =>
            adapter.package ? [adapter.package] : [],
          ),
        ),
      ].map(async (name) => [name, await installedPackage(name)] as const),
    ),
  );
  const inventory = selected.map((adapter) => {
    const installed = adapter.package ? packages.get(adapter.package) : null;
    const referenceVersion = adapter.package
      ? (lock.packages["node_modules/" + adapter.package]?.version ?? null)
      : null;
    return {
      id: adapter.id,
      domain: adapter.domain,
      package: adapter.package,
      availability: adapter.package
        ? installed
          ? "installed"
          : "missing"
        : "built-in",
      version: adapter.package ? (installed?.version ?? null) : process.version,
      referenceVersion,
      installCommand:
        adapter.package && !installed
          ? `npm install --save-dev --save-exact ${adapter.package}${referenceVersion ? "@" + referenceVersion : ""}`
          : null,
    };
  });
  return {
    schemaVersion: 1,
    node: process.version,
    platform: String(process.platform),
    architecture: String(process.arch),
    ready: inventory.every((adapter) => adapter.availability !== "missing"),
    adapters: inventory,
    nextSteps: [
      "Run bpl run --domain name --adapter native-json for a dependency-free first check.",
      "Install only the optional packages you want to compare, then run bpl doctor again.",
    ],
  };
}

export function unknownAdapter(id: string) {
  return new UsageError("BPL_UNKNOWN_ADAPTER", "Unknown adapter: " + id, [
    "Choose an adapter ID: " + adapters.map((adapter) => adapter.id).join(", "),
    "Run bpl doctor to see installed packages and exact install commands.",
  ]);
}

export function doctorMarkdown(report: Awaited<ReturnType<typeof doctor>>) {
  return [
    "# Environment check",
    "",
    `Node.js ${report.node}; ${report.platform}/${report.architecture}.`,
    "",
    "Availability checks only; use run to test behavior.",
    "",
    "| Adapter | Domain | Availability | Version | Install missing package |",
    "| --- | --- | --- | --- | --- |",
    ...report.adapters.map(
      (adapter) =>
        `| ${adapter.id} | ${adapter.domain} | ${adapter.availability} | ${adapter.version ?? "—"} | ${adapter.installCommand ? "`" + adapter.installCommand + "`" : "—"} |`,
    ),
    "",
    ...report.nextSteps,
    "",
  ].join("\n");
}
