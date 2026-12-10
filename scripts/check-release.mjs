import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";

const pkg = JSON.parse(await readFile("package.json", "utf8"));
assert.equal(pkg.name, "bad-pattern-list", "Unexpected release package name");
assert.match(
  pkg.version,
  /^\d+\.\d+\.\d+$/,
  "Release version must be stable x.y.z",
);
assert.equal(
  pkg.repository.url,
  "git+https://github.com/gorira-tatsu/bad-pattern-list.git",
);
assert.equal(
  Object.keys(pkg.dependencies ?? {}).length,
  0,
  "Production dependencies must remain empty",
);
const lock = JSON.parse(await readFile("npm-shrinkwrap.json", "utf8"));
assert.equal(
  lock.version,
  pkg.version,
  "Shrinkwrap version must match package.json",
);
assert.equal(
  lock.packages[""].version,
  pkg.version,
  "Shrinkwrap root version must match package.json",
);
const publish = process.env.RELEASE_PUBLISH === "true";
const ref = process.env.GITHUB_REF ?? "";
const event = process.env.GITHUB_EVENT_NAME ?? "";
if (publish) {
  assert.equal(
    process.env.GITHUB_REPOSITORY,
    "gorira-tatsu/bad-pattern-list",
    "Publishing is restricted to the upstream repository",
  );
  assert.ok(
    event === "push" || event === "workflow_dispatch",
    "Unsupported publication event",
  );
  if (event === "push") {
    assert.equal(
      ref,
      "refs/tags/v" + pkg.version,
      "Release tag must match package.json version",
    );
  } else {
    assert.equal(
      ref,
      "refs/heads/main",
      "Manual publication must run from main",
    );
  }
  execFileSync("git", ["merge-base", "--is-ancestor", "HEAD", "origin/main"], {
    stdio: "pipe",
  });
  const response = await fetch(
    "https://registry.npmjs.org/" + pkg.name + "/" + pkg.version,
    { signal: AbortSignal.timeout(30000) },
  );
  assert.equal(
    response.status,
    404,
    response.ok
      ? "This version is already published; choose a new version"
      : "Registry availability check failed",
  );
}
process.stdout.write(
  JSON.stringify({ name: pkg.name, version: pkg.version, publish, ref }) + "\n",
);
