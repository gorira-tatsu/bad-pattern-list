import { createHash, timingSafeEqual } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { basename, resolve } from "node:path";
import { readFile, writeFile, mkdir } from "node:fs/promises";

const execute = promisify(execFile);
const reportPath = process.argv[2] ?? "docs/comparisons/latest.json";
const outputDirectory = resolve(process.argv[3] ?? "docs/comparisons");
const reportBytes = await readFile(reportPath);
const report = JSON.parse(reportBytes);
const lockText = await readFile("npm-shrinkwrap.json", "utf8");
const lock = JSON.parse(lockText);
const checkedAt = new Date().toISOString();
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const registry = "https://registry.npmjs.org/";

async function download(url, maximum = 64 * 1024 * 1024) {
  const parsed = new URL(url);
  if (
    parsed.protocol !== "https:" ||
    parsed.hostname !== "registry.npmjs.org" ||
    parsed.username ||
    parsed.password
  )
    throw new Error("Only public npm registry HTTPS downloads are supported");
  const response = await fetch(parsed, {
    signal: AbortSignal.timeout(30000),
    redirect: "error",
  });
  if (!response.ok)
    throw new Error(
      `Registry request failed: ${response.status} ${parsed.pathname}`,
    );
  if (Number(response.headers.get("content-length")) > maximum)
    throw new Error("Registry response exceeds size limit");
  const chunks = [];
  let length = 0;
  for await (const chunk of response.body) {
    length += chunk.length;
    if (length > maximum)
      throw new Error("Registry response exceeds size limit");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
async function json(url) {
  return JSON.parse(await download(url));
}
function verifyIntegrity(bytes, integrity, label) {
  if (typeof integrity !== "string")
    throw new Error(`${label}: missing integrity`);
  const tokens = integrity
    .trim()
    .split(/\s+/)
    .map((token) => {
      const match =
        /^(sha256|sha384|sha512)-([A-Za-z0-9+/]+={0,2})(?:\?.*)?$/.exec(token);
      if (!match)
        throw new Error(`${label}: unsupported integrity algorithm or format`);
      return { algorithm: match[1], digest: Buffer.from(match[2], "base64") };
    });
  for (const { algorithm, digest } of tokens) {
    const actual = createHash(algorithm).update(bytes).digest();
    if (actual.length !== digest.length || !timingSafeEqual(actual, digest))
      throw new Error(`${label}: integrity mismatch`);
  }
}
function repositoryURL(metadata) {
  const original =
    typeof metadata.repository === "string"
      ? metadata.repository
      : metadata.repository?.url;
  if (!original) return null;
  let value = original
    .replace(/^git\+/, "")
    .replace(/^git:\/\//, "https://")
    .replace(/^git@([^:]+):/, "https://$1/");
  value = value.replace(/\.git$/, "").replace(/\/$/, "");
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      !["github.com", "gitlab.com", "bitbucket.org", "codeberg.org"].includes(
        url.hostname,
      )
    )
      return null;
    return url.href.replace(/\/$/, "");
  } catch {
    return null;
  }
}
async function findTag(repository, name, version, gitHead) {
  if (!repository)
    return {
      tag: null,
      reason: "No supported public HTTPS source repository in npm metadata.",
    };
  try {
    const { stdout } = await execute(
      "git",
      ["-c", "credential.helper=", "ls-remote", "--tags", repository + ".git"],
      {
        timeout: 20000,
        maxBuffer: 8 * 1024 * 1024,
        env: {
          ...process.env,
          GIT_TERMINAL_PROMPT: "0",
          GIT_ASKPASS: "/usr/bin/false",
        },
      },
    );
    const refs = new Map(
      stdout
        .trim()
        .split("\n")
        .map((line) => {
          const [commit, ref] = line.split(/\s+/);
          return [ref, commit];
        }),
    );
    const candidates = [
      `v${version}`,
      version,
      `${name}@${version}`,
      `${name.split("/").at(-1)}@${version}`,
    ];
    for (const candidate of candidates) {
      const ref = "refs/tags/" + candidate;
      const commit = refs.get(ref + "^{}") ?? refs.get(ref);
      if (!commit) continue;
      const matchesGitHead = gitHead ? commit === gitHead : null;
      const host = new URL(repository).hostname;
      const route =
        host === "gitlab.com"
          ? "/-/tags/"
          : host === "bitbucket.org"
            ? "/src/"
            : "/tree/";
      return {
        tag: {
          name: candidate,
          ref,
          commit,
          url: repository + route + encodeURIComponent(candidate),
          matchesGitHead,
        },
        reason:
          matchesGitHead === false
            ? "Tag exists but does not match npm gitHead; do not treat it as the package source commit."
            : null,
      };
    }
    return {
      tag: null,
      reason:
        "No exact version-shaped tag found in the actual remote tag inventory.",
    };
  } catch (error) {
    return {
      tag: null,
      reason: `Remote tags unavailable: ${error.killed ? "timeout" : (error.code ?? "request failed")}.`,
    };
  }
}

const packages = [];
const natives = [];
const seen = new Set();
for (const adapter of report.adapters) {
  if (!adapter.package) {
    const capturedHash = report.environment?.executableSha256;
    const captured =
      typeof capturedHash === "string" &&
      /^[a-f0-9]{64}$/.test(capturedHash) &&
      adapter.version === report.environment.node;
    natives.push({
      adapter: adapter.id,
      version: adapter.version,
      url: "https://nodejs.org/",
      artifactKind: "executed-node-binary",
      sha256: captured ? capturedHash : null,
      reason: captured
        ? "Hash captured from process.execPath during this report's execution. This identifies the executed local binary, not an official Node.js distribution archive."
        : "This report did not capture matching Node executable bytes. Matching version/platform labels alone cannot establish binary identity.",
    });
    continue;
  }
  const name = adapter.package;
  const version = adapter.version;
  const key = `${name}@${version}`;
  if (seen.has(key)) continue;
  seen.add(key);
  if (!/^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/i.test(name))
    throw new Error("Invalid package name");
  if (
    !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(version)
  ) {
    packages.push({
      name,
      version,
      availability: "not-measured",
      artifact: null,
      reason: "Report has no installed exact semantic version.",
    });
    continue;
  }
  const endpoint = registry + encodeURIComponent(name);
  const [metadata, inventory] = await Promise.all([
    json(endpoint + "/" + encodeURIComponent(version)),
    json(endpoint),
  ]);
  if (metadata.name !== name || metadata.version !== version)
    throw new Error("Registry identity does not match report");
  const bytes = await download(metadata.dist?.tarball);
  verifyIntegrity(bytes, metadata.dist.integrity, key + " registry");
  const locked = lock.packages?.["node_modules/" + name];
  const lockedVersionMatches = locked?.version === version;
  if (lockedVersionMatches)
    verifyIntegrity(bytes, locked.integrity, key + " shrinkwrap");
  const repository = repositoryURL(metadata);
  const gitHead =
    typeof metadata.gitHead === "string" &&
    /^[a-f0-9]{40,64}$/i.test(metadata.gitHead)
      ? metadata.gitHead
      : null;
  const sourceTag = await findTag(repository, name, version, gitHead);
  packages.push({
    name,
    version,
    packageURL: `https://www.npmjs.com/package/${name}/v/${version}`,
    homepage: typeof metadata.homepage === "string" ? metadata.homepage : null,
    repository,
    sourceCommit: gitHead,
    sourceCommitURL:
      repository && gitHead
        ? repository +
          (new URL(repository).hostname === "gitlab.com"
            ? "/-/commit/"
            : "/commit/") +
          gitHead
        : null,
    ...sourceTag,
    publishedAt: inventory.time?.[version] ?? null,
    deprecated: metadata.deprecated ?? null,
    engines: metadata.engines ?? null,
    distTags: inventory["dist-tags"] ?? {},
    latestVersion: inventory["dist-tags"]?.latest ?? null,
    latestPublishedAt: inventory.time?.[inventory["dist-tags"]?.latest] ?? null,
    latestIsTestedVersion: inventory["dist-tags"]?.latest === version,
    artifact: {
      kind: "npm-tarball",
      url: metadata.dist.tarball,
      bytes: bytes.length,
      sha256: sha256(bytes),
      npmIntegrity: metadata.dist.integrity,
      registryIntegrityVerified: true,
      referenceLockVersion: locked?.version ?? null,
      referenceLockVersionMatches: lockedVersionMatches,
      referenceLockIntegrityVerified: lockedVersionMatches ? true : null,
    },
  });
}
const output = {
  schemaVersion: 1,
  checkedAt,
  report: {
    inputFile: basename(reportPath),
    generatedAt: report.generatedAt,
    revision: report.revision,
    sha256: sha256(reportBytes),
    datasetHash: report.datasetHash,
    rulesHash: report.rulesHash,
    buildHash: report.buildHash,
  },
  referenceLock: {
    sha256: sha256(lockText),
    matchesReportLockHash: sha256(JSON.stringify(lockText)) === report.lockHash,
  },
  scope:
    "Downloaded top-level npm tarballs for exact tested versions. Does not hash installed extracted trees, transitive packages, or prove publisher identity. Remote tags and npm gitHead are separate observations.",
  packages,
  natives,
};
const cell = (value) =>
  String(value ?? "unavailable")
    .replaceAll("|", "&#124;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\n", " ");
const lines = [
  "# Package artifact provenance",
  "",
  `Checked: ${checkedAt}. Tested report: ${report.generatedAt}.`,
  "",
  `Report bytes SHA-256: \`${output.report.sha256}\`. ${resolve(reportPath) === resolve("docs/comparisons/latest.json") ? "This binds the records to the exact [comparison JSON](latest.json)." : `Input file: ${cell(basename(reportPath))}. Retain that input with these records.`}`,
  "",
  "SHA-256 below identifies the downloaded npm `.tgz` bytes. Each artifact passed npm registry integrity verification. Matching reference-lock versions also passed shrinkwrap integrity verification. A matching hash identifies bytes; it does not prove that an installed directory was unmodified or that the publisher is trustworthy.",
  "",
  "| Tested package | Version | Latest published version | Latest version tested here? | Published at |",
  "| --- | --- | --- | --- | --- |",
  ...packages.map(
    (p) =>
      `| ${p.packageURL ? `[${p.name}](${p.packageURL})` : cell(p.name)} | ${cell(p.version)} | ${cell(p.latestVersion)} | ${p.latestIsTestedVersion ? "yes" : "no"} | ${cell(p.publishedAt)} |`,
  ),
  "",
];
for (const p of packages) {
  lines.push(`## ${p.name} ${p.version}`, "");
  if (!p.artifact) {
    lines.push(cell(p.reason), "");
    continue;
  }
  lines.push(
    `- [Exact npm version](${p.packageURL}) · [Downloaded tarball](${p.artifact.url})${p.repository ? ` · [Source repository](${p.repository})` : ""}`,
    `- Tarball SHA-256: \`${p.artifact.sha256}\``,
    `- npm integrity: \`${p.artifact.npmIntegrity}\``,
    `- Reference-lock integrity: ${p.artifact.referenceLockIntegrityVerified ? "verified" : "not checked: exact locked version differs or is absent"}.`,
    `- Source commit from npm metadata: ${p.sourceCommitURL ? `[${p.sourceCommit}](${p.sourceCommitURL})` : "unavailable"}.`,
    `- Confirmed remote tag: ${p.tag ? `[${cell(p.tag.name)}](${p.tag.url}), commit \`${p.tag.commit}\`, npm gitHead match: ${p.tag.matchesGitHead ?? "unknown"}` : "unavailable"}.`,
    ...(p.reason ? [`- Tag limitation: ${cell(p.reason)}`] : []),
    `- Registry latest tag at check time: \`${cell(p.latestVersion)}\`. ${p.latestIsTestedVersion ? "This exact version appears in the measured report." : "This newer or different tag has not been tested by this report."}`,
    ...(p.deprecated ? [`- Registry deprecation: ${cell(p.deprecated)}`] : []),
    "",
  );
}
lines.push(
  "## Node.js reference adapters",
  "",
  ...natives.map(
    (n) =>
      `- [${n.adapter}](${n.url}), ${cell(n.version)}. ${n.sha256 ? `Executed binary SHA-256: \`${n.sha256}\`.` : "SHA-256 unavailable."} ${n.reason}`,
  ),
  "",
  "[Method and limitations](../PROVENANCE.md) · [Machine-readable artifact records](provenance.json)",
  "",
);
await mkdir(outputDirectory, { recursive: true });
await writeFile(
  resolve(outputDirectory, "provenance.json"),
  JSON.stringify(output, null, 2) + "\n",
);
await writeFile(resolve(outputDirectory, "provenance.md"), lines.join("\n"));
process.stdout.write(
  `Verified ${packages.filter((p) => p.artifact).length} npm artifacts; recorded ${natives.length} native references using only captured binary hashes.\n`,
);
