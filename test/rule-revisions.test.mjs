import { test } from "node:test";
import assert from "node:assert/strict";
import {
  getCases,
  getRules,
  lintCases,
  parseRules,
  runCases,
} from "bad-pattern-list";
import { caseSchema } from "../dist/schema.js";

const cases = await getCases();
const rules = await getRules();
const sample = cases.find((c) => c.id === "name.mononym");
const selected = sample ?? cases.find((c) => c.domain === "name");
const rule = rules.find((r) => r.id === selected.ruleId);

test("rule revisions detect stale expectations independently of library versions", async () => {
  const revised = { ...rule, revision: "2" };
  const findings = lintCases([selected], [revised]);
  assert.ok(
    findings.some((f) => f.code === "rule-revision" && f.severity === "error"),
  );
  await assert.rejects(
    runCases([selected], { adapters: ["native-json"], rules: [revised] }),
    /revision/,
  );
  assert.deepEqual(
    lintCases([{ ...selected, ruleRevision: "2" }], [revised]),
    [],
  );
});

test("unversioned external inputs remain readable and can be migrated explicitly", () => {
  const { ruleRevision, ...legacyCase } = selected;
  const { revision, ...legacyRule } = rule;
  assert.deepEqual(lintCases([legacyCase], [legacyRule]), []);
  assert.ok(
    lintCases([legacyCase], [rule]).some(
      (f) => f.code === "missing-rule-revision" && f.severity === "warning",
    ),
  );
});

test("source editions and byte hashes survive parsing and reject malformed revisions", () => {
  const source = {
    ...selected.sources[0],
    edition: "RFC example edition",
    contentSha256: "a".repeat(64),
  };
  const parsed = caseSchema.parse({ ...selected, sources: [source] });
  assert.deepEqual(parsed.sources, [source]);
  assert.throws(
    () =>
      caseSchema.parse({
        ...selected,
        sources: [{ ...source, contentSha256: "bad" }],
      }),
    /SHA-256/,
  );
  assert.throws(
    () =>
      caseSchema.parse({
        ...selected,
        sources: [{ ...source, contentSha256: "a".repeat(64) + "\n" }],
      }),
    /SHA-256/,
  );
  for (const revision of ["0", "01", "1.0", 1, "", "1\n"]) {
    assert.throws(() => parseRules([{ ...rule, revision }]));
    assert.throws(() =>
      caseSchema.parse({ ...selected, ruleRevision: revision }),
    );
  }
});

test("CI detects changed contracts without a revision increment but permits source refreshes", async () => {
  const { checkRuleRevisions } =
    await import("../scripts/check-rule-revisions.mjs");
  assert.match(
    checkRuleRevisions(
      [rule],
      [{ ...rule, assertion: "Changed semantics" }],
    )[0],
    /increment revision/,
  );
  assert.deepEqual(
    checkRuleRevisions(
      [rule],
      [{ ...rule, revision: "2", assertion: "Changed semantics" }],
    ),
    [],
  );
  assert.deepEqual(
    checkRuleRevisions(
      [rule],
      [{ ...rule, sources: [{ ...rule.sources[0], accessed: "2026-12-11" }] }],
    ),
    [],
  );
  assert.match(
    checkRuleRevisions([{ ...rule, revision: "2" }], [rule])[0],
    /decreased/,
  );
});
