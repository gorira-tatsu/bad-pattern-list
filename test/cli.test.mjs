import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync, execFile } from "node:child_process";
import { promisify } from "node:util";
import {
  mkdtemp,
  readFile,
  writeFile,
  rm,
  readdir,
  cp,
} from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { createServer } from "node:http";
import { once } from "node:events";
import { classify } from "../dist/runner.js";
import { parseCases } from "../dist/schema.js";
const cli = new URL("../dist/cli.js", import.meta.url).pathname;
const fixture = JSON.parse(
  await readFile(new URL("../cases/name.json", import.meta.url)),
);
const invoke = (args, input) =>
  spawnSync(process.execPath, [cli, ...args], {
    input,
    encoding: "utf8",
    maxBuffer: 12 * 1024 * 1024,
  });
const parsed = (result) => {
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
};
const temporary = async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "bpl test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
};

test("the source-backed collection reproduces the reviewed adapter baseline", async () => {
  const report = parsed(invoke(["run"]));
  assert.ok(report.cases.length >= 30);
  assert.equal(
    report.results.length,
    report.cases.reduce(
      (count, c) =>
        count + report.adapters.filter((a) => a.domain === c.domain).length,
      0,
    ),
  );
  assert.equal(report.adapters.length, 14);
  assert.equal(report.summary["execution-error"], 0);
  const baseline = JSON.parse(
    await readFile(new URL("./baseline.json", import.meta.url)),
  );
  assert.deepEqual(
    report.results.map(({ durationMs, ...row }) => row),
    baseline,
  );
  assert.ok(report.lockHash && report.environment.icu);
  for (const domain of ["phone", "date", "name", "email"])
    assert.ok(report.cases.filter((c) => c.domain === domain).length >= 10);
});
test("JSON and NDJSON stdin preserve Unicode inputs", () => {
  const json = parsed(
    invoke(
      ["run", "-", "--adapter", "zod"],
      JSON.stringify(fixture.slice(1, 3)),
    ),
  );
  const ndjson = parsed(
    invoke(
      ["run", "-", "--adapter", "zod", "--input-format", "ndjson"],
      fixture
        .slice(1, 3)
        .map((c) => JSON.stringify(c))
        .join("\n"),
    ),
  );
  assert.deepEqual(
    json.results.map((r) => r.outcome),
    ndjson.results.map((r) => r.outcome),
  );
  assert.notEqual(json.results[0].outcome.value, json.results[1].outcome.value);
});
test("probe accepts raw lines without inventing an expected result", () => {
  const result = parsed(
    invoke(
      [
        "probe",
        "-",
        "--domain",
        "name",
        "--input-format",
        "lines",
        "--adapter",
        "valibot",
      ],
      "  Sora  \nZoë\n",
    ),
  );
  assert.equal(result.results[0].outcome.value, "  Sora  ");
  assert.equal(result.summary.unresolved, 2);
  assert.equal(
    invoke(["probe", "-", "--domain", "name", "--strict"], '"Sora"').status,
    1,
  );
});
test("malformed and empty input fail on stderr with no report", () => {
  for (const input of ["", "{broken", "[]"]) {
    const result = invoke(["run", "-"], input);
    assert.equal(result.status, 2);
    assert.equal(result.stdout, "");
    assert.ok(JSON.parse(result.stderr).error);
  }
});
test("strict schema rejects duplicate IDs, unknown keys, path traversal and wrong expectation types", () => {
  assert.throws(() => parseCases([fixture[0], fixture[0]]), /Duplicate/);
  assert.throws(() => parseCases([{ ...fixture[0], extra: true }]));
  assert.throws(() => parseCases([{ ...fixture[0], id: "../../escape" }]));
  assert.throws(() =>
    parseCases([{ ...fixture[0], expected: { kind: "equals", value: true } }]),
  );
});
test("import validates the whole batch and never replaces existing cases", async (t) => {
  const dir = await temporary(t);
  parsed(
    invoke(["import", "-", "--into", dir], JSON.stringify(fixture.slice(0, 2))),
  );
  const original = await readFile(join(dir, fixture[0].id + ".json"), "utf8");
  assert.equal(
    invoke(["import", "-", "--into", dir], JSON.stringify(fixture.slice(0, 2)))
      .status,
    2,
  );
  assert.equal(
    await readFile(join(dir, fixture[0].id + ".json"), "utf8"),
    original,
  );
  assert.equal(
    invoke(
      ["import", "-", "--into", dir],
      JSON.stringify([{ ...fixture[2], id: "new" }, {}]),
    ).status,
    2,
  );
  assert.equal((await readdir(dir)).length, 2);
  const result = parsed(invoke(["run", dir, "--adapter", "zod"]));
  assert.equal(result.summary.match, 2);
});
test("a wrong expected value is a mismatch and strict exits 1", () => {
  const input = JSON.stringify({
    ...fixture[0],
    expected: { kind: "equals", value: "wrong" },
  });
  const result = invoke(["run", "-", "--adapter", "zod", "--strict"], input);
  assert.equal(result.status, 1);
  assert.equal(JSON.parse(result.stdout).summary.mismatch, 1);
});
test("explicit cross-domain comparisons are unsupported, not mismatches", () => {
  const report = parsed(
    invoke(["run", "-", "--adapter", "luxon"], JSON.stringify(fixture[0])),
  );
  assert.equal(report.summary.unsupported, 1);
});
test("worker timeout terminates execution and returns exit 2", () => {
  const result = invoke(
    ["run", "-", "--adapter", "zod", "--timeout-ms", "1"],
    JSON.stringify(fixture[0]),
  );
  assert.equal(result.status, 2);
  assert.match(
    JSON.parse(result.stdout).results[0].outcome.message,
    /exceeded/,
  );
});
test("classification preserves errors and unknown expectations", () => {
  const equals = { kind: "equals", value: true },
    unknown = { kind: "unresolved", reason: "No evidence" };
  assert.equal(classify(equals, { kind: "value", value: true }), "match");
  assert.equal(classify(equals, { kind: "value", value: false }), "mismatch");
  assert.equal(
    classify(unknown, { kind: "error", message: "boom" }),
    "execution-error",
  );
  assert.equal(
    classify(unknown, { kind: "unsupported", reason: "no API" }),
    "unsupported",
  );
  assert.equal(classify(unknown, { kind: "value", value: true }), "unresolved");
});
test("diff detects additions, removals, changed cases, changed behavior and settings", async (t) => {
  const dir = await temporary(t),
    before = join(dir, "before.json"),
    after = join(dir, "after.json");
  const report = parsed(
    invoke(
      ["run", "-", "--adapter", "zod"],
      JSON.stringify(fixture.slice(0, 2)),
    ),
  );
  await writeFile(before, JSON.stringify(report));
  await writeFile(after, JSON.stringify(report));
  assert.equal(parsed(invoke(["diff", before, after])).changes.length, 0);
  const changed = structuredClone(report);
  changed.results[0].outcome.value = "changed";
  changed.results[0].state = "mismatch";
  changed.results.pop();
  changed.results.push({ ...report.results[1], caseId: "new-case" });
  changed.adapters[0].version = "future";
  await writeFile(after, JSON.stringify(changed));
  const delta = invoke(["diff", before, after, "--strict"]);
  assert.equal(delta.status, 1);
  assert.equal(JSON.parse(delta.stdout).configurationChanged, true);
  assert.deepEqual(
    JSON.parse(delta.stdout).changes.map((c) => c.kind),
    ["behavior-changed", "removed", "added"],
  );
  changed.results[0].caseHash = "new-hash";
  await writeFile(after, JSON.stringify(changed));
  assert.equal(
    parsed(invoke(["diff", before, after])).changes[0].kind,
    "case-changed",
  );
});
test("NDJSON results include metadata and Markdown escapes table delimiters", () => {
  const input = JSON.stringify({
    ...fixture[0],
    input: "<tag>|",
    expected: { kind: "equals", value: "<tag>|" },
  });
  const nd = invoke(
    ["run", "-", "--adapter", "zod", "--format", "ndjson"],
    input,
  );
  assert.equal(nd.status, 0);
  assert.deepEqual(
    nd.stdout
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l).kind),
    ["metadata", "result"],
  );
  const md = invoke(
    ["run", "-", "--adapter", "zod", "--format", "markdown"],
    input,
  );
  assert.equal(md.status, 0);
  assert.match(md.stdout, /&lt;tag&gt;&#124;/);
});
test("invalid options and filters fail loudly", () => {
  for (const args of [
    ["run", "--domain", "typo"],
    ["run", "--adapter", "typo"],
    ["validate", "--strict"],
    ["run", "--format", "csv"],
    ["run", "--input-format", "typo"],
    ["run", "--timeout-ms", "NaN"],
  ])
    assert.equal(invoke(args).status, 2);
});
test("input size limits stop oversized stdin", () => {
  const r = invoke(["run", "-"], " ".repeat(5 * 1024 * 1024 + 1));
  assert.equal(r.status, 2);
  assert.match(r.stderr, /5 MiB/);
});
test("curl can pipe a real HTTP response to the CLI", async (t) => {
  const server = createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(fixture[0]));
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const address = server.address();
  assert.equal(typeof address, "object");
  const command =
    'set -o pipefail; curl -fsS "$BPL_TEST_URL" | "$BPL_TEST_NODE" "$BPL_TEST_CLI" run - --adapter zod';
  const result = await promisify(execFile)("/bin/bash", ["-c", command], {
    env: {
      ...process.env,
      BPL_TEST_URL: "http://127.0.0.1:" + address.port,
      BPL_TEST_NODE: process.execPath,
      BPL_TEST_CLI: cli,
    },
  });
  assert.equal(JSON.parse(result.stdout).summary.match, 1);
  const failure =
    'set -o pipefail; curl -fsS --max-time 2 http://127.0.0.1:1 | "$BPL_TEST_NODE" "$BPL_TEST_CLI" run -';
  await assert.rejects(
    promisify(execFile)("/bin/bash", ["-c", failure], {
      env: {
        ...process.env,
        BPL_TEST_NODE: process.execPath,
        BPL_TEST_CLI: cli,
      },
    }),
  );
});

test("the built package runs without any node_modules and reports missing comparisons", async (t) => {
  const dir = await temporary(t);
  for (const path of [
    "dist",
    "schema",
    "cases",
    "rules",
    "package.json",
    "npm-shrinkwrap.json",
  ])
    await cp(new URL("../" + path, import.meta.url), join(dir, path), {
      recursive: true,
    });
  const run = (args, input) =>
    spawnSync(
      process.execPath,
      ["--no-global-search-paths", join(dir, "dist/cli.js"), ...args],
      {
        input,
        encoding: "utf8",
        env: { ...process.env, NODE_PATH: "" },
        maxBuffer: 12 * 1024 * 1024,
      },
    );
  assert.equal(
    parsed(run(["validate"])).count,
    parsed(invoke(["validate"])).count,
  );
  assert.equal(parsed(run(["run", "--case", "name.mononym"])).summary.match, 1);
  const name = parsed(run(["probe", "-", "--domain", "name"], '"Sora"'));
  assert.deepEqual(
    name.adapters.map((a) => a.id),
    ["native-json"],
  );
  assert.equal(name.results[0].outcome.value, "Sora");
  assert.equal(name.revision, "unavailable");
  const date = parsed(run(["probe", "-", "--domain", "date"], '"2024-02-29"'));
  assert.equal(date.adapters[0].id, "native-date");
  assert.equal(date.results[0].outcome.value, true);
  const absent = parsed(
    run(["probe", "-", "--domain", "phone"], '"+442079460018"'),
  );
  assert.equal(absent.summary.unsupported, 2);
  assert.equal(absent.adapters[0].availability, "missing");
  const explicit = parsed(
    run(["probe", "-", "--domain", "name", "--adapter", "zod"], '"Sora"'),
  );
  assert.equal(explicit.summary.unsupported, 1);
  const schema = parsed(run(["schema"]));
  assert.ok(schema.oneOf);
});
test("native date marks IANA arithmetic unsupported instead of pretending UTC", () => {
  const report = parsed(
    invoke(
      [
        "probe",
        "-",
        "--domain",
        "date",
        "--operation",
        "calendar-day-hours",
        "--time-zone",
        "America/New_York",
        "--adapter",
        "native-date",
      ],
      '"2024-03-09T12:00:00"',
    ),
  );
  assert.equal(report.summary.unsupported, 1);
});
test("sources require a rule classification and exact section", () => {
  const base = fixture[0];
  for (const key of ["kind", "section"]) {
    const bad = structuredClone(base);
    delete bad.sources[0][key];
    assert.throws(() => parseCases([bad]));
  }
});

test("raw lines preserve whitespace-only values and NDJSON diagnostics keep original line numbers", () => {
  const report = parsed(
    invoke(
      [
        "probe",
        "-",
        "--domain",
        "name",
        "--adapter",
        "native-json",
        "--input-format",
        "lines",
      ],
      "   \n",
    ),
  );
  assert.equal(report.results[0].outcome.value, "   ");
  const invalid = invoke(
    ["probe", "-", "--domain", "name", "--input-format", "ndjson"],
    "\nBAD",
  );
  assert.equal(invalid.status, 2);
  assert.match(JSON.parse(invalid.stderr).error, /line 2/);
});

test("region filters select metadata across domains and optionally include general cases", () => {
  const input = [
    { ...fixture[0], id: "local.jp", countries: ["JP"] },
    { ...fixture[0], id: "local.gb-jp", countries: ["GB", "JP"] },
    { ...fixture[0], id: "local.us", countries: ["US"] },
    { ...fixture[0], id: "general", countries: [] },
  ];
  const select = (args) =>
    parsed(
      invoke(
        ["run", "-", "--adapter", "native-json", ...args],
        JSON.stringify(input),
      ),
    );
  assert.deepEqual(
    select(["--region", "JP"]).cases.map((c) => c.id),
    ["local.jp", "local.gb-jp"],
  );
  assert.deepEqual(
    select(["--region", "GB,US"]).cases.map((c) => c.id),
    ["local.gb-jp", "local.us"],
  );
  assert.deepEqual(
    select(["--region", "JP", "--include-global"]).cases.map((c) => c.id),
    ["local.jp", "local.gb-jp", "general"],
  );
  assert.equal(
    invoke(["run", "-", "--region", "DE"], JSON.stringify(input)).status,
    2,
  );
  for (const args of [
    ["run", "--region", "jp"],
    ["cases", "--region", "JP,"],
    ["cases", "--region", ""],
    ["cases", "--include-global"],
    ["probe", "--domain", "name", "--region", "JP"],
    ["run", "--country", "JP"],
  ])
    assert.equal(invoke(args).status, 2);
  assert.deepEqual(
    parsed(invoke(["template", "--domain", "phone"])).countries,
    [],
  );
  assert.deepEqual(
    parsed(
      invoke(
        [
          "probe",
          "-",
          "--domain",
          "phone",
          "--country",
          "GB",
          "--adapter",
          "libphonenumber-js",
        ],
        '"020 7946 0018"',
      ),
    ).cases[0].countries,
    [],
  );
});

test("country labels survive import and export and reject malformed or duplicate values", async (t) => {
  for (const countries of [["jp"], ["JPN"], ["JP", "JP"], [1], "JP", null]) {
    assert.equal(
      invoke(["validate", "-"], JSON.stringify({ ...fixture[0], countries }))
        .status,
      2,
    );
  }
  const { countries, ...legacy } = fixture[0];
  assert.deepEqual(parseCases([legacy])[0].countries, []);
  const dir = await temporary(t);
  parsed(
    invoke(
      ["import", "-", "--into", dir],
      JSON.stringify({ ...fixture[0], countries: ["JP", "GB"] }),
    ),
  );
  assert.deepEqual(
    JSON.parse(await readFile(join(dir, fixture[0].id + ".json"))).countries,
    ["JP", "GB"],
  );
  const exported = parsed(invoke(["cases"]));
  const country = exported.flatMap((c) => c.countries)[0];
  assert.ok(country, "Bundled cases must include country-specific examples");
  const selected = parsed(invoke(["cases", "--region", country]));
  assert.deepEqual(
    selected,
    exported.filter((c) => c.countries.includes(country)),
  );
  assert.equal(
    parsed(invoke(["schema"])).oneOf[0].properties.countries.uniqueItems,
    true,
  );
});
