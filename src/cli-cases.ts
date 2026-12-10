import {
  caseSchema,
  domains,
  parseCases,
  expectationSchema,
  type Case,
} from "./schema.js";
import { decode, loadCases, readInput } from "./io.js";
import type { Command } from "./cli-options.js";

export function template(domain: string): Case {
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
  if (domain === "csv")
    return caseSchema.parse({
      ...common,
      domain,
      operation: "parse-csv",
      input: "001,NULL,",
      context: { policy: "rfc4180-table" },
    });
  if (domain === "json")
    return caseSchema.parse({
      ...common,
      domain,
      operation: "parse-integer",
      input: "9007199254740993",
      context: { policy: "exact-integer" },
    });
  if (domain === "decimal")
    return caseSchema.parse({
      ...common,
      domain,
      operation: "decimal-add",
      input: "0.1",
      context: { operand: "0.2" },
    });
  if (domain === "identifier")
    return caseSchema.parse({
      ...common,
      domain,
      operation: "validate-lei",
      input: "",
      context: { policy: "syntax-checksum" },
    });
  throw new Error("Domain must be " + domains.join(", "));
}
export async function loadCommandCases({ command, path, values }: Command) {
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
  return cases;
}

export function selectCases(cases: Case[], { values, regions }: Command) {
  if (values.domain) {
    if (!domains.some((domain) => domain === values.domain))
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
  return cases;
}
