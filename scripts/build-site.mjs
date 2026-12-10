import {
  cp,
  mkdir,
  readdir,
  readFile,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const docs = join(root, "docs");
const staged = join(root, "report/pages-source");
const built = join(root, "report/pages-site");
const repository = "https://github.com/gorira-tatsu/bad-pattern-list";
const revision = process.env.GITHUB_SHA ?? "main";
const base = "/bad-pattern-list/";

async function files(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) result.push(...(await files(path)));
    else if (entry.isFile()) result.push(path);
  }
  return result;
}

if (process.argv.includes("--check")) {
  let checked = 0;
  await stat(join(built, "index.html"));
  for (const file of (await files(built)).filter((path) =>
    path.endsWith(".html"),
  )) {
    const html = await readFile(file, "utf8");
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const href = match[1].replaceAll("&amp;", "&");
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href)) continue;
      const page = relative(built, file).split(sep).join("/");
      const url = new URL(href, "https://site.example" + base + page);
      if (!url.pathname.startsWith(base))
        throw new Error(`Link escapes site: ${file}: ${href}`);
      let target = join(
        built,
        decodeURIComponent(url.pathname.slice(base.length)),
      );
      try {
        if ((await stat(target)).isDirectory())
          target = join(target, "index.html");
        await stat(target);
      } catch {
        throw new Error(`Broken built link: ${file}: ${href}`);
      }
      checked++;
    }
  }
  process.stdout.write(`Checked ${checked} local links in built HTML.\n`);
} else {
  await rm(staged, { recursive: true, force: true });
  await mkdir(dirname(staged), { recursive: true });
  await cp(docs, staged, { recursive: true });
  await rm(join(staged, "rule-notes"), { recursive: true, force: true });
  const documentFiles = (await files(docs)).filter(
    (path) => !path.startsWith(join(docs, "rule-notes") + sep),
  );
  const documentSet = new Set(documentFiles);
  let pages = 0;
  for (const file of documentFiles.filter((path) => path.endsWith(".md"))) {
    let text = await readFile(file, "utf8");
    const rewrite = async (target) => {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\/)/i.test(target)) return target;
      const [, pathname, suffix = ""] = target.match(/^([^?#]+)(.*)$/) ?? [];
      if (!pathname) return target;
      const resolved = resolve(dirname(file), decodeURIComponent(pathname));
      await stat(resolved);
      if (resolved.startsWith(docs + sep)) return target;
      if (!resolved.startsWith(root))
        throw new Error(`Link leaves repository: ${file}: ${target}`);
      return (
        repository +
        "/blob/" +
        revision +
        "/" +
        relative(root, resolved).split(sep).join("/") +
        suffix
      );
    };
    const matches = [
      ...text.matchAll(/\]\(([^\s)]+)\)|^\[[^\]]+\]:\s+(\S+)/gm),
    ];
    for (const match of matches.reverse()) {
      const target = match[1] ?? match[2];
      const replacement = await rewrite(target);
      text =
        text.slice(0, match.index) +
        match[0].replace(target, replacement) +
        text.slice(match.index + match[0].length);
    }
    if (!text.startsWith("---\n")) {
      const title = text.match(/^#\s+(.+)$/m)?.[1] ?? relative(docs, file);
      const local = relative(docs, file).split(sep).join("/");
      const japanese = local.startsWith("ja/");
      const counterpart = japanese ? local.slice(3) : "ja/" + local;
      const alternate = documentSet.has(join(docs, counterpart))
        ? "/" + counterpart.replace(/\.md$/, ".html")
        : japanese
          ? "/index.html"
          : "/ja/index.html";
      text =
        `---\ntitle: ${JSON.stringify(title)}\nlang: ${japanese ? "ja" : "en"}\nalternate: ${JSON.stringify(alternate)}\n---\n\n` +
        text;
    }
    await writeFile(join(staged, relative(docs, file)), text);
    pages++;
  }
  process.stdout.write(
    `Prepared ${pages} documentation pages in report/pages-source.\n`,
  );
}
