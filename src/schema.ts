export type Value = string | number | boolean | null;
export type Expectation =
  { kind: "equals"; value: Value } | { kind: "unresolved"; reason: string };
export type Outcome =
  | { kind: "value"; value: Value }
  | { kind: "unsupported"; reason: string }
  | { kind: "error"; message: string };
export type Source = {
  url: string;
  accessed: string;
  kind: "standard" | "official" | "guidance" | "policy";
  section: string;
  note: string;
};
export type Common = {
  schemaVersion: 1;
  id: string;
  ruleId?: string;
  title: string;
  assumption: string;
  rationale: string;
  tags: string[];
  countries: string[];
  sources: Source[];
  provenance: {
    kind: "synthetic" | "reserved" | "imported";
    license: string;
    attribution: string;
  };
  expected: Expectation;
  input: string;
};
export type Case = Common &
  (
    | {
        domain: "phone";
        operation: "validate" | "e164" | "national";
        context: { country?: string };
      }
    | {
        domain: "date";
        operation:
          | "validate-date"
          | "calendar-day-hours"
          | "elapsed-day-hours"
          | "epoch-milliseconds";
        context: { timeZone: string };
      }
    | {
        domain: "email";
        operation: "validate-email";
        context: { policy: "ascii-smtp-mailbox" };
      }
    | {
        domain: "name";
        operation: "preserve" | "nonempty";
        context: { policy: "preserve-original" };
      }
  );
export type Domain = Case["domain"];

export function object(
  value: unknown,
  allowed?: string[],
): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    throw new Error("Expected an object");
  if (allowed)
    for (const key of Object.keys(value))
      if (!allowed.includes(key)) throw new Error("Unexpected field: " + key);
  return Object.fromEntries(Object.entries(value));
}
export function string(
  value: unknown,
  field: string,
  min = 0,
  max = 16384,
): string {
  if (typeof value !== "string" || value.length < min || value.length > max)
    throw new Error(field + ": invalid string or length");
  return value;
}
export function choice<const T extends readonly string[]>(
  value: unknown,
  choices: T,
  field: string,
): T[number] {
  for (const item of choices) if (value === item) return item;
  throw new Error(field + ": expected " + choices.join(", "));
}
export function array(value: unknown, field: string, max = 1000): unknown[] {
  if (!Array.isArray(value) || value.length > max)
    throw new Error(
      field + ": expected an array of at most " + max + " entries",
    );
  return value;
}
function scalar(value: unknown): Value {
  if (
    value === null ||
    typeof value === "boolean" ||
    (typeof value === "number" && Number.isFinite(value))
  )
    return value;
  return string(value, "value");
}
function schema<T>(parse: (value: unknown) => T) {
  return {
    parse,
    safeParse(
      value: unknown,
    ): { success: true; data: T } | { success: false; error: Error } {
      try {
        return { success: true, data: parse(value) };
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error : new Error(String(error)),
        };
      }
    },
  };
}
export const expectationSchema = schema<Expectation>((value) => {
  const v = object(value);
  const kind = choice(v.kind, ["equals", "unresolved"], "expected.kind");
  if (kind === "equals") {
    object(v, ["kind", "value"]);
    return { kind, value: scalar(v.value) };
  }
  object(v, ["kind", "reason"]);
  return { kind, reason: string(v.reason, "expected.reason", 1, 2000) };
});
export const outcomeSchema = schema<Outcome>((value) => {
  const v = object(value);
  const kind = choice(
    v.kind,
    ["value", "unsupported", "error"],
    "outcome.kind",
  );
  if (kind === "value") {
    object(v, ["kind", "value"]);
    return { kind, value: scalar(v.value) };
  }
  if (kind === "unsupported") {
    object(v, ["kind", "reason"]);
    return { kind, reason: string(v.reason, "outcome.reason", 1) };
  }
  object(v, ["kind", "message"]);
  return { kind, message: string(v.message, "outcome.message", 1) };
});
export function parseSource(value: unknown): Source {
  const v = object(value, ["url", "accessed", "kind", "section", "note"]);
  const url = string(v.url, "source.url", 1, 4000);
  if (!["https:", "http:"].includes(new URL(url).protocol))
    throw new Error("Source URL must use HTTP(S)");
  const accessed = string(v.accessed, "source.accessed");
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(accessed) ||
    !Number.isFinite(Date.parse(accessed)) ||
    new Date(accessed).toISOString().slice(0, 10) !== accessed
  )
    throw new Error("Invalid source access date");
  return {
    url,
    accessed,
    kind: choice(
      v.kind,
      ["standard", "official", "guidance", "policy"],
      "source.kind",
    ),
    section: string(v.section, "source.section", 1, 2000),
    note: string(v.note, "source.note", 1, 2000),
  };
}
export const caseSchema = schema<Case>((value) => {
  const v = object(value, [
    "schemaVersion",
    "id",
    "ruleId",
    "title",
    "assumption",
    "rationale",
    "tags",
    "countries",
    "sources",
    "provenance",
    "expected",
    "input",
    "domain",
    "operation",
    "context",
  ]);
  if (v.schemaVersion !== 1) throw new Error("schemaVersion must equal 1");
  const id = string(v.id, "id");
  if (!/^[a-z0-9][a-z0-9._-]{0,99}$/.test(id))
    throw new Error("Invalid case ID");
  let ruleId: string | undefined;
  if (v.ruleId !== undefined) {
    ruleId = string(v.ruleId, "ruleId");
    if (!/^[a-z0-9][a-z0-9._-]{0,99}$/.test(ruleId))
      throw new Error("Invalid rule ID");
  }
  const p = object(v.provenance, ["kind", "license", "attribution"]);
  const countries = array(
    v.countries === undefined ? [] : v.countries,
    "countries",
    250,
  ).map((value) => {
    const code = string(value, "countries entry");
    if (!/^[A-Z]{2}$/.test(code))
      throw new Error(
        "countries entries must be two-letter uppercase region codes",
      );
    return code;
  });
  if (new Set(countries).size !== countries.length)
    throw new Error("countries must not contain duplicate entries");
  const common: Common = {
    schemaVersion: 1,
    id,
    ...(ruleId === undefined ? {} : { ruleId }),
    title: string(v.title, "title", 1, 300),
    assumption: string(v.assumption, "assumption", 1, 2000),
    rationale: string(v.rationale, "rationale", 1, 4000),
    countries,
    tags: array(v.tags ?? [], "tags", 30).map((t) => string(t, "tag", 1, 100)),
    sources: array(v.sources, "sources", 20).map(parseSource),
    provenance: {
      kind: choice(
        p.kind,
        ["synthetic", "reserved", "imported"],
        "provenance.kind",
      ),
      license: string(p.license, "license", 1, 100),
      attribution: string(p.attribution, "attribution", 1, 2000),
    },
    expected: expectationSchema.parse(v.expected),
    input: string(v.input, "input"),
  };
  if (common.expected.kind === "equals") {
    if (!common.sources.length)
      throw new Error("Reviewed expectations require at least one source");
    const actual = common.expected.value;
    const boolean = [
      "validate",
      "validate-email",
      "validate-date",
      "nonempty",
    ].includes(String(v.operation));
    const number = [
      "calendar-day-hours",
      "elapsed-day-hours",
      "epoch-milliseconds",
    ].includes(String(v.operation));
    if (
      boolean
        ? typeof actual !== "boolean"
        : number
          ? typeof actual !== "number"
          : typeof actual !== "string" && actual !== null
    )
      throw new Error("Expected value has the wrong type for this operation");
  }
  const domain = choice(v.domain, ["phone", "date", "name", "email"], "domain");
  if (domain === "phone") {
    const context = object(v.context, ["country"]);
    let country: string | undefined;
    if (context.country !== undefined) {
      country = string(context.country, "country");
      if (!/^[A-Z]{2}$/.test(country))
        throw new Error("Country must be a two-letter uppercase region code");
    }
    return {
      ...common,
      domain,
      operation: choice(
        v.operation,
        ["validate", "e164", "national"],
        "operation",
      ),
      context: country ? { country } : {},
    };
  }
  if (domain === "date") {
    const context = object(v.context, ["timeZone"]);
    return {
      ...common,
      domain,
      operation: choice(
        v.operation,
        [
          "validate-date",
          "calendar-day-hours",
          "elapsed-day-hours",
          "epoch-milliseconds",
        ],
        "operation",
      ),
      context: { timeZone: string(context.timeZone, "timeZone", 1, 100) },
    };
  }
  if (domain === "email") {
    const context = object(v.context, ["policy"]);
    return {
      ...common,
      domain,
      operation: choice(v.operation, ["validate-email"], "operation"),
      context: {
        policy: choice(context.policy, ["ascii-smtp-mailbox"], "policy"),
      },
    };
  }
  const context = object(v.context, ["policy"]);
  return {
    ...common,
    domain,
    operation: choice(v.operation, ["preserve", "nonempty"], "operation"),
    context: {
      policy: choice(context.policy, ["preserve-original"], "policy"),
    },
  };
});
export const requestSchema = schema((value: unknown) => {
  const v = object(value, ["adapter", "test"]);
  return {
    adapter: string(v.adapter, "adapter", 1),
    test: caseSchema.parse(v.test),
  };
});
export function parseCases(values: unknown[]): Case[] {
  if (values.length === 0 || values.length > 1000)
    throw new Error("Provide between 1 and 1000 cases");
  const seen = new Set<string>();
  return values.map((value, index) => {
    const result = caseSchema.safeParse(value);
    if (!result.success)
      throw new Error("Case " + (index + 1) + ": " + result.error.message);
    if (seen.has(result.data.id))
      throw new Error("Duplicate case ID: " + result.data.id);
    seen.add(result.data.id);
    return result.data;
  });
}
