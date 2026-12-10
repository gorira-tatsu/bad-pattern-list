import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const temporary = await mkdtemp(join(tmpdir(), "bpl-package-"));
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
try {
  const packed = JSON.parse(
    execFileSync(
      npm,
      ["pack", "--ignore-scripts", "--json", "--pack-destination", temporary],
      { encoding: "utf8" },
    ),
  );
  assert.equal(packed.length, 1);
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
      join(temporary, packed[0].filename),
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
    "PASS: isolated tarball has zero production dependencies; native checks and missing-package behavior work; one optional phone package can be added separately.\n",
  );
} finally {
  await rm(temporary, { recursive: true, force: true });
}
