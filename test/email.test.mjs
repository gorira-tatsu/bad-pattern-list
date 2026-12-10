import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { getCases, getRules, lintCases } from "bad-pattern-list";

test("email cannot attach a phone validation rule with the same truth-value shape", async () => {
  const c = (await getCases()).find((c) => c.domain === "email");
  const findings = lintCases(
    [{ ...c, ruleId: "phone.full-field-validation" }],
    await getRules(),
  );
  assert.ok(findings.some((f) => f.code === "operation-scope"));
});

test("country-only rule selection excludes general rules unless requested", () => {
  const cli = new URL("../dist/cli.js", import.meta.url).pathname;
  const query = (args) =>
    JSON.parse(
      execFileSync(
        process.execPath,
        [cli, "rules", "--region", "CA", ...args],
        { encoding: "utf8" },
      ),
    );
  const local = query([]),
    withGeneral = query(["--include-global"]);
  assert.ok(local.length > 0);
  assert.ok(local.every((r) => r.scope.countries.includes("CA")));
  assert.ok(withGeneral.some((r) => r.scope.countries.length === 0));
  assert.ok(
    withGeneral.every(
      (r) => r.scope.countries.length === 0 || r.scope.countries.includes("CA"),
    ),
  );
});
