import { test } from "node:test";
import assert from "node:assert/strict";
import { getCases, runCases } from "bad-pattern-list";

const adapters = ["valibot-email", "yup-email"];
const cases = await getCases();

test("email adapters retain practical-policy differences from SMTP syntax", async () => {
  const selected = cases.filter((c) =>
    ["email.simple", "email.quoted-space", "email.consecutive-dots"].includes(
      c.id,
    ),
  );
  const report = await runCases(selected, { adapters });
  assert.equal(report.results.length, 6);
  assert.deepEqual(
    report.results
      .filter((r) => r.state !== "match")
      .map((r) => [r.caseId, r.adapter, r.state, r.outcome]),
    [
      [
        "email.quoted-space",
        "valibot-email",
        "mismatch",
        { kind: "value", value: false },
      ],
      [
        "email.quoted-space",
        "yup-email",
        "mismatch",
        { kind: "value", value: false },
      ],
      [
        "email.consecutive-dots",
        "yup-email",
        "mismatch",
        { kind: "value", value: true },
      ],
    ],
  );
});

test("Yup optional empty string stays visible instead of adding required validation", async () => {
  const base = cases.find((c) => c.id === "email.simple");
  const report = await runCases(
    [{ ...base, input: "", expected: { kind: "equals", value: false } }],
    { adapters },
  );
  assert.deepEqual(
    report.results.map((r) => [r.adapter, r.state, r.outcome]),
    [
      ["valibot-email", "match", { kind: "value", value: false }],
      ["yup-email", "mismatch", { kind: "value", value: true }],
    ],
  );
});
