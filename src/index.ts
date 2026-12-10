import { run } from "./runner.js";
import { parseCases } from "./schema.js";
import { parseRules, type Rule } from "./rules.js";

export { getRules, lintCases, parseRules } from "./rules.js";
export type { Rule, LintFinding } from "./rules.js";

export { caseSchema, parseCases } from "./schema.js";
export type {
  Case,
  Domain,
  Expectation,
  Outcome,
  Source,
  Value,
  Common,
} from "./schema.js";

export { getCases } from "./data.js";

export async function runCases(
  input: unknown[],
  options: {
    adapters?: string[];
    timeoutMs?: number;
    rules?: Rule[];
    concurrency?: number;
  } = {},
) {
  const cases = parseCases(input);
  const timeout = options.timeoutMs ?? 3000;
  if (!Number.isInteger(timeout) || timeout < 1 || timeout > 60000)
    throw new Error("Timeout must be an integer between 1 and 60000 ms");
  const ids = options.adapters ?? [];
  if (!Array.isArray(ids) || ids.some((id) => typeof id !== "string"))
    throw new Error("adapters must be an array of adapter IDs");
  return run(
    cases,
    [...new Set(ids)],
    timeout,
    options.rules === undefined ? undefined : parseRules(options.rules),
    options.concurrency,
  );
}

export type { Row } from "./runner.js";

export { states } from "./runner.js";
