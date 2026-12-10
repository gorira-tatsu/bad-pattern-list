import { fileURLToPath } from "node:url";
import { readInput } from "./io.js";
import { parseRules, type Rule } from "./rule-validation.js";

export { parseRules, lintCases } from "./rule-validation.js";
export type { Rule, LintFinding } from "./rule-validation.js";

export async function getRules(path?: string): Promise<Rule[]> {
  return parseRules(
    JSON.parse(
      await readInput(
        path ??
          fileURLToPath(new URL("../rules/catalog.json", import.meta.url)),
      ),
    ),
  );
}
