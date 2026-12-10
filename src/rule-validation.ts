import {
  array,
  choice,
  object,
  parseCases,
  parseSource,
  revision,
  string,
  type Case,
  type Source,
} from "./schema.js";

export type Rule = {
  id: string;
  revision?: string;
  title: string;
  kind: Source["kind"];
  assertion: string;
  scope: {
    countries: string[];
    operations: Case["operation"][];
    period: string;
  };
  exceptions: string[];
  sources: Source[];
};
export type LintFinding = {
  severity: "error" | "warning";
  code:
    | "rule-revision"
    | "missing-rule-revision"
    | "unknown-rule"
    | "country-scope"
    | "operation-scope"
    | "missing-rule"
    | "unresolved-expectation"
    | "missing-evidence";
  message: string;
  caseId: string;
  ruleId: string | null;
};
export function parseRules(value: unknown): Rule[] {
  const ids = new Set<string>();
  return array(value, "rules").map((item) => {
    const v = object(item, [
      "id",
      "revision",
      "title",
      "kind",
      "assertion",
      "scope",
      "exceptions",
      "sources",
    ]);
    const id = string(v.id, "rule.id");
    if (!/^[a-z0-9][a-z0-9._-]{0,99}$/.test(id))
      throw new Error("Invalid rule ID");
    if (ids.has(id)) throw new Error("Duplicate rule ID: " + id);
    ids.add(id);
    const scope = object(v.scope, ["countries", "operations", "period"]);
    const countries = array(scope.countries, "rule.scope.countries", 250).map(
      (value) => {
        const code = string(value, "country");
        if (!/^[A-Z]{2}$/.test(code))
          throw new Error("Invalid rule country code");
        return code;
      },
    );
    const operations = array(scope.operations, "rule.scope.operations", 10).map(
      (value) =>
        choice(
          value,
          [
            "validate",
            "validate-email",
            "e164",
            "national",
            "validate-date",
            "calendar-day-hours",
            "elapsed-day-hours",
            "epoch-milliseconds",
            "preserve",
            "nonempty",
            "parse-integer",
            "parse-csv",
            "decimal-add",
            "decimal-round",
            "validate-lei",
            "validate-jp-corporate-number",
          ],
          "rule.scope.operation",
        ),
    );
    if (!operations.length)
      throw new Error("Rule must declare at least one operation");
    if (
      new Set(countries).size !== countries.length ||
      new Set(operations).size !== operations.length
    )
      throw new Error("Rule scope must not contain duplicate entries");
    const sources = array(v.sources, "rule.sources", 100).map(parseSource);
    if (!sources.length) throw new Error("Rule requires at least one source");
    return {
      id,
      ...(v.revision === undefined ? {} : { revision: revision(v.revision) }),
      title: string(v.title, "rule.title", 1, 300),
      kind: choice(
        v.kind,
        ["standard", "official", "guidance", "policy"],
        "rule.kind",
      ),
      assertion: string(v.assertion, "rule.assertion", 1, 4000),
      scope: {
        countries,
        operations,
        period: string(scope.period, "rule.scope.period", 1, 2000),
      },
      exceptions: array(v.exceptions, "rule.exceptions", 50).map((value) =>
        string(value, "rule.exception", 1, 2000),
      ),
      sources,
    };
  });
}
export function lintCases(input: unknown[], registry: unknown): LintFinding[] {
  const cases = parseCases(input);
  const rules = new Map(parseRules(registry).map((rule) => [rule.id, rule]));
  const findings: LintFinding[] = [];
  for (const c of cases) {
    const add = (
      severity: LintFinding["severity"],
      code: LintFinding["code"],
      message: string,
    ) =>
      findings.push({
        severity,
        code,
        message,
        caseId: c.id,
        ruleId: c.ruleId ?? null,
      });
    if (c.expected.kind === "unresolved")
      add(
        "warning",
        "unresolved-expectation",
        "Expected behavior has not been reviewed",
      );
    if (!c.sources.length)
      add("warning", "missing-evidence", "Case has no supporting source");
    if (!c.ruleId) {
      add("warning", "missing-rule", "Case is not linked to a rule");
      continue;
    }
    const rule = rules.get(c.ruleId);
    if (!rule) {
      add(
        "error",
        "unknown-rule",
        "Rule does not exist in the selected registry",
      );
      continue;
    }
    if (c.ruleRevision !== undefined && c.ruleRevision !== rule.revision)
      add(
        "error",
        "rule-revision",
        "Case expects rule revision " +
          c.ruleRevision +
          "; selected registry has " +
          (rule.revision ?? "no revision"),
      );
    else if (rule.revision !== undefined && c.ruleRevision === undefined)
      add(
        "warning",
        "missing-rule-revision",
        "Pin ruleRevision to " + rule.revision + " after reviewing the rule",
      );
    if (!rule.scope.operations.includes(c.operation))
      add(
        "error",
        "operation-scope",
        "Case operation is outside the rule scope",
      );
    if (
      rule.scope.countries.length &&
      (!c.countries.length ||
        c.countries.some((code) => !rule.scope.countries.includes(code)))
    )
      add(
        "error",
        "country-scope",
        "Case countries are outside the rule scope",
      );
  }
  return findings;
}
