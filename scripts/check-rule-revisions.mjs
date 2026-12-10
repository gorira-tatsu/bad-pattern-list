import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { pathToFileURL } from "node:url";

export function checkRuleRevisions(before, after) {
  const previous = new Map(before.map((rule) => [rule.id, rule]));
  const errors = [];
  for (const rule of after) {
    const old = previous.get(rule.id);
    if (!old?.revision) continue;
    if (!rule.revision || BigInt(rule.revision) < BigInt(old.revision)) {
      errors.push(`${rule.id}: revision cannot be removed or decreased`);
      continue;
    }
    const contract = ({ assertion, scope, exceptions }) => ({
      assertion,
      scope,
      exceptions,
    });
    if (
      !isDeepStrictEqual(contract(old), contract(rule)) &&
      old.revision === rule.revision
    )
      errors.push(
        `${rule.id}: contract changed; increment revision and review linked case ruleRevision values`,
      );
  }
  return errors;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const ref = process.argv[2] ?? "origin/main";
  const sha = execFileSync(
    "git",
    ["rev-parse", "--verify", "--end-of-options", `${ref}^{commit}`],
    { encoding: "utf8" },
  ).trim();
  const before = JSON.parse(
    execFileSync("git", ["show", `${sha}:rules/catalog.json`], {
      encoding: "utf8",
    }),
  );
  const after = JSON.parse(await readFile("rules/catalog.json", "utf8"));
  const errors = checkRuleRevisions(before, after);
  if (errors.length) {
    process.stderr.write(errors.join("\n") + "\n");
    process.exitCode = 1;
  } else
    process.stdout.write(
      "Rule contract revisions are consistent with " + sha + "\n",
    );
}
