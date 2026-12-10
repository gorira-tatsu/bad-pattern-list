import { execFileSync } from "node:child_process";
import { mkdtemp, writeFile, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const font = process.env.BPL_DEMO_FONT ?? "/System/Library/Fonts/Menlo.ttc";
const scenes = [
  {
    title: "Select country-specific cases",
    command: "node dist/cli.js run --region JP --adapter temporal,luxon",
    args: ["run", "--region", "JP", "--adapter", "temporal,luxon"],
  },
  {
    title: "Pipe raw values; observe before asserting",
    command:
      "printf '%s\\n' 'Sora' 'Zoe Example' |\n  node dist/cli.js probe - --domain name --input-format lines --adapter zod,valibot",
    args: [
      "probe",
      "-",
      "--domain",
      "name",
      "--input-format",
      "lines",
      "--adapter",
      "zod,valibot",
    ],
    input: "Sora\nZoe Example\n",
  },
  {
    title: "Compare phone implementations",
    command:
      "node dist/cli.js run --domain phone --adapter libphonenumber-js,awesome-phonenumber",
    args: [
      "run",
      "--domain",
      "phone",
      "--adapter",
      "libphonenumber-js,awesome-phonenumber",
    ],
  },
];
const directory = await mkdtemp(join(tmpdir(), "bpl-demo-"));
await mkdir("docs/assets", { recursive: true });
const frames = [];
const transcript = [];
try {
  for (const [index, scene] of scenes.entries()) {
    const raw = execFileSync(process.execPath, ["dist/cli.js", ...scene.args], {
      input: scene.input,
      encoding: "utf8",
      maxBuffer: 12 * 1024 * 1024,
    });
    const report = JSON.parse(raw);
    if (report.results.some((row) => row.state === "execution-error"))
      throw new Error("Demo command returned an execution error");
    const lines = [
      "Report summary (full CLI output is JSON)",
      `${report.cases.length} cases / ${report.results.length} comparisons`,
      ...Object.entries(report.summary).map(
        ([state, count]) => `${state.padEnd(18)} ${count}`,
      ),
      ...report.adapters.map((adapter) => `${adapter.id} @ ${adapter.version}`),
      ...report.results
        .slice(0, 2)
        .map((row) => `${row.caseId}: ${JSON.stringify(row.outcome)}`),
    ];
    transcript.push({
      title: scene.title,
      command: scene.command,
      summary: lines,
      report,
    });
    for (const complete of [false, true]) {
      const text = [
        scene.title,
        "",
        "$ " + scene.command,
        "",
        ...(complete ? lines : []),
      ].join("\n");
      const textFile = join(directory, "text.txt");
      const frame = join(directory, `${index}-${complete}.png`);
      await writeFile(textFile, text);
      execFileSync("magick", [
        "-size",
        "1240x620",
        "xc:#101827",
        "-font",
        font,
        "-pointsize",
        "21",
        "-fill",
        "#e5edf9",
        "-interline-spacing",
        "7",
        "-annotate",
        "+30+48",
        "@" + textFile,
        frame,
      ]);
      frames.push("-delay", complete ? "450" : "100", frame);
    }
  }
  execFileSync("magick", [
    ...frames,
    "-loop",
    "0",
    "-layers",
    "Optimize",
    "docs/assets/cli-demo.gif",
  ]);
  await writeFile(
    "docs/assets/demo-transcript.json",
    JSON.stringify(transcript, null, 2) + "\n",
  );
} finally {
  await rm(directory, { recursive: true, force: true });
}
