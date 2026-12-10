import { test } from "node:test";
import assert from "node:assert/strict";
import { getCases, runCases } from "bad-pattern-list";

const adapters = ["native-json-number", "lossless-json"];
const cases = (await getCases()).filter((c) => c.domain === "json");

test("integer parsing preserves exact output without comparing shortest decimal spellings", async () => {
  const selected = cases.filter((c) =>
    [
      "json.integer-two53-after",
      "json.integer-negative-two53-after",
      "json.integer-two63",
      "json.integer-negative-zero",
    ].includes(c.id),
  );
  const report = await runCases(selected, { adapters });
  assert.equal(report.results.length, 8);
  assert.deepEqual(
    report.results
      .filter((r) => r.state !== "match")
      .map((r) => [r.caseId, r.adapter, r.state, r.outcome]),
    [
      [
        "json.integer-two53-after",
        "native-json-number",
        "mismatch",
        { kind: "value", value: "9007199254740992" },
      ],
      [
        "json.integer-negative-two53-after",
        "native-json-number",
        "mismatch",
        { kind: "value", value: "-9007199254740992" },
      ],
    ],
  );
});

test("integer fixtures keep mathematical expectations as strings", async () => {
  assert.equal(cases.length, 16);
  for (const c of cases) {
    assert.equal(typeof c.input, "string");
    assert.equal(c.expected.value, BigInt(c.input).toString());
  }
  const report = await runCases(cases, { adapters: ["lossless-json"] });
  assert.equal(report.results.length, 16);
  assert.ok(report.results.every((r) => r.state === "match"));
});

test("integer operation rejects out-of-contract tokens instead of comparing formatting", async () => {
  const base = cases[0];
  const invalid = ["1e3", "1.0", "01", "+1", '"1"', " 1", "1\n", "[1]"];
  const report = await runCases(
    invalid.map((input, index) => ({
      ...base,
      id: `json.out-of-contract-${index}`,
      input,
    })),
    { adapters },
  );
  assert.equal(report.results.length, invalid.length * adapters.length);
  assert.ok(report.results.every((r) => r.state === "execution-error"));
});
