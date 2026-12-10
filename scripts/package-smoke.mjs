import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const temporary = await mkdtemp(join(tmpdir(), "bpl-package-"));
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
try {
  let tarball;
  if (process.argv[2]) {
    assert.equal(
      process.argv.length,
      3,
      "Usage: node scripts/package-smoke.mjs [tarball]",
    );
    tarball = resolve(process.argv[2]);
  } else {
    const packed = JSON.parse(
      execFileSync(
        npm,
        ["pack", "--ignore-scripts", "--json", "--pack-destination", temporary],
        { encoding: "utf8" },
      ),
    );
    assert.equal(packed.length, 1);
    tarball = join(temporary, packed[0].filename);
  }
  await writeFile(
    join(temporary, "package.json"),
    JSON.stringify({ name: "bpl-smoke", version: "1.0.0", private: true }),
  );
  execFileSync(
    npm,
    [
      "install",
      "--omit=dev",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      tarball,
    ],
    { cwd: temporary, stdio: "pipe" },
  );
  const modules = (await readdir(join(temporary, "node_modules"))).filter(
    (name) => !name.startsWith("."),
  );
  assert.deepEqual(
    modules,
    ["bad-pattern-list"],
    "Production install must contain only this package",
  );
  const root = join(temporary, "node_modules", "bad-pattern-list");
  const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  assert.equal(Object.keys(pkg.dependencies ?? {}).length, 0);
  const consumer = join(temporary, "consumer.mjs");
  await writeFile(
    consumer,
    `
import assert from 'node:assert/strict';
import { runCases } from 'bad-pattern-list';
import { getCases, getRules } from 'bad-pattern-list/data';
import { parseCases, lintCases } from 'bad-pattern-list/validation';
import names from 'bad-pattern-list/cases/name.json' with { type: 'json' };
const cases = (await getCases()).filter(c => c.id === 'name.mononym');
assert.ok(names.some(c => c.id === 'name.mononym'));
assert.equal(parseCases(cases).length, 1);
assert.equal(lintCases(cases, await getRules()).length, 0);
const report = await runCases(cases, { adapters: ['native-json'] });
assert.equal(report.results[0].state, 'match');
`,
  );
  execFileSync(process.execPath, [consumer], { cwd: temporary, stdio: "pipe" });
  const typedConsumer = join(temporary, "consumer.mts");
  await writeFile(
    typedConsumer,
    `
import { getCases, runCases, type Case } from 'bad-pattern-list';
const cases: Case[] = await getCases();
const report = await runCases(cases.filter(c => c.domain === 'name'), { adapters: ['native-json'] });
const count: number = report.summary.match;
void count;
`,
  );
  execFileSync(
    process.execPath,
    [
      new URL("../node_modules/typescript/bin/tsc", import.meta.url).pathname,
      "--noEmit",
      "--strict",
      "--module",
      "NodeNext",
      "--target",
      "ES2023",
      typedConsumer,
    ],
    { cwd: temporary, stdio: "pipe" },
  );
  const cli = join(root, "dist", "cli.js");
  const run = (args, input) =>
    JSON.parse(
      execFileSync(process.execPath, [cli, ...args], {
        input,
        encoding: "utf8",
        cwd: temporary,
      }),
    );
  const report = run(
    ["probe", "-", "--domain", "name", "--adapter", "native-json"],
    '"Sora"',
  );
  assert.equal(report.results[0].outcome.value, "Sora");
  assert.equal(report.results[0].state, "unresolved");
  const missing = run(
    ["probe", "-", "--domain", "phone", "--adapter", "libphonenumber-js"],
    '"+442079460018"',
  );
  assert.equal(missing.results[0].state, "unsupported");
  const date = run(
    ["probe", "-", "--domain", "date", "--adapter", "native-date"],
    '"2024-02-29"',
  );
  assert.equal(date.results[0].outcome.value, true);
  assert.equal(run(["validate"]).valid, true);
  execFileSync(
    npm,
    [
      "install",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      "--save-exact",
      "libphonenumber-js@" + pkg.devDependencies["libphonenumber-js"],
    ],
    { cwd: temporary, stdio: "pipe" },
  );
  const phone = run([
    "run",
    "--case",
    "phone.uk-national",
    "--adapter",
    "libphonenumber-js",
  ]);
  assert.equal(phone.results[0].state, "match");
  assert.equal(
    phone.adapters[0].version,
    pkg.devDependencies["libphonenumber-js"],
  );
  process.stdout.write(
    "PASS: isolated tarball has zero production dependencies; public ESM and TypeScript imports work; native checks and missing-package behavior work; one optional phone package can be added separately.\n",
  );
} finally {
  await rm(temporary, { recursive: true, force: true });
}
