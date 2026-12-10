import { createReadStream } from "node:fs";
import {
  readdir,
  mkdir,
  writeFile,
  rename,
  rm,
  access,
  stat,
} from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { randomUUID, createHash } from "node:crypto";
import type { Case } from "./schema.js";
import { parseCases } from "./schema.js";

export const maxBytes = 5 * 1024 * 1024;
export const builtin = new URL("../cases/", import.meta.url);
export async function readInput(path: string): Promise<string> {
  const stream = path === "-" ? process.stdin : createReadStream(path);
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of stream) {
    const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += bytes.length;
    if (size > maxBytes) {
      stream.destroy();
      throw new Error("Input exceeds 5 MiB");
    }
    chunks.push(bytes);
  }
  return Buffer.concat(chunks)
    .toString("utf8")
    .replace(/^\uFEFF/, "");
}
export function decode(text: string, format: string): unknown[] {
  if (format === "lines")
    return text.split(/\r?\n/).filter((line) => line.length > 0);
  if (!text.trim()) throw new Error("Empty input");
  if (format === "ndjson")
    return text
      .split(/\r?\n/)
      .map((line, i) => ({ line, number: i + 1 }))
      .filter(({ line }) => line.trim())
      .map(({ line, number }) => {
        try {
          return JSON.parse(line);
        } catch {
          throw new Error("Invalid NDJSON at line " + number);
        }
      });
  if (format !== "json")
    throw new Error("Input format must be json, ndjson, or lines");
  const value: unknown = JSON.parse(text);
  return Array.isArray(value) ? value : [value];
}
export async function loadCases(
  path: string | undefined,
  format: string,
): Promise<Case[]> {
  if (path) {
    if (path !== "-" && (await stat(path)).isDirectory()) {
      const files = (await readdir(path))
        .filter((f) => f.endsWith(".json") || f.endsWith(".ndjson"))
        .sort();
      const all: unknown[] = [];
      let bytes = 0;
      for (const file of files) {
        const input = await readInput(join(path, file));
        bytes += Buffer.byteLength(input);
        if (bytes > maxBytes) throw new Error("Directory input exceeds 5 MiB");
        all.push(
          ...decode(input, file.endsWith(".ndjson") ? "ndjson" : "json"),
        );
      }
      return parseCases(all);
    }
    return parseCases(decode(await readInput(path), format));
  }
  return loadCases(fileURLToPath(builtin), "json");
}
export function hash(value: unknown): string {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}
export async function emit(text: string, output?: string): Promise<void> {
  if (!output || output === "-") {
    process.stdout.write(text);
    return;
  }
  await mkdir(dirname(resolve(output)), { recursive: true });
  const temp = output + "." + randomUUID() + ".tmp";
  try {
    await writeFile(temp, text, { flag: "wx" });
    await rename(temp, output);
  } finally {
    await rm(temp, { force: true });
  }
}
export async function importCases(
  cases: Case[],
  directory: string,
): Promise<number> {
  await mkdir(directory, { recursive: true });
  for (const test of cases) {
    try {
      await access(join(directory, test.id + ".json"));
      throw new Error("Case already exists: " + test.id);
    } catch (error) {
      if (
        !(error instanceof Error) ||
        !("code" in error) ||
        error.code !== "ENOENT"
      )
        throw error;
    }
  }
  const created: string[] = [];
  try {
    for (const test of cases) {
      const path = join(directory, test.id + ".json");
      await writeFile(path, JSON.stringify(test, null, 2) + "\n", {
        flag: "wx",
      });
      created.push(path);
    }
  } catch (error) {
    await Promise.all(created.map((path) => rm(path, { force: true })));
    throw error;
  }
  return created.length;
}
