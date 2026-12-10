import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";

const rules = JSON.parse(await readFile("rules/catalog.json", "utf8"));
const report = JSON.parse(
  await readFile("docs/comparisons/latest.json", "utf8"),
);
const cases = [];
for (const file of (await readdir("cases"))
  .filter((f) => f.endsWith(".json"))
  .sort())
  for (const test of JSON.parse(await readFile("cases/" + file, "utf8")))
    cases.push({ file, test });
const ids = new Set(rules.map((r) => r.id));
if (ids.size !== rules.length) throw new Error("Duplicate rule ID");
for (const { test } of cases)
  if (!ids.has(test.ruleId))
    throw new Error("Unlinked bundled case: " + test.id);
const cell = (value) =>
  String(value).replaceAll("|", "&#124;").replaceAll("\n", " ");
const countryNames = {
  AU: ["Australia", "オーストラリア"],
  CA: ["Canada", "カナダ"],
  CN: ["China", "中国"],
  DE: ["Germany", "ドイツ"],
  ES: ["Spain", "スペイン"],
  FR: ["France", "フランス"],
  GB: ["United Kingdom", "英国"],
  HK: ["Hong Kong", "香港"],
  IE: ["Ireland", "アイルランド"],
  IT: ["Italy", "イタリア"],
  JP: ["Japan", "日本"],
  NL: ["Netherlands", "オランダ"],
  TW: ["Taiwan", "台湾"],
  US: ["United States", "米国"],
};
const domains = {
  csv: ["CSV string tables", "CSVの文字列テーブル"],
  json: ["JSON integer precision", "JSONの整数精度"],
  decimal: ["Decimal arithmetic", "小数の計算と丸め"],
  identifier: ["Corporate identifiers", "法人識別子"],
  phone: ["Phone numbers", "電話番号"],
  date: ["Dates and time", "日付と時刻"],
  name: ["Names", "氏名"],
  email: ["Email addresses", "メールアドレス"],
};
for (const lang of ["en", "ja"]) {
  const ja = lang === "ja";
  const directory = ja ? "docs/ja/rules" : "docs/rules";
  const root = ja ? "../../../" : "../../";
  const notesRoot = ja ? "docs/rule-notes/ja/" : "docs/rule-notes/";
  const titles = new Map();
  await mkdir(directory, { recursive: true });
  for (const rule of rules) {
    const note = await readFile(notesRoot + rule.id + ".md", "utf8");
    for (const heading of ja
      ? ["なぜ必要か", "実装するときの注意", "具体例"]
      : ["Why this matters", "What to do", "Read the example"])
      if (!note.includes("## " + heading))
        throw new Error(`Missing explanation ${rule.id}/${lang}: ${heading}`);
    const title = note.match(/^# (.+)$/m)?.[1] ?? rule.title;
    titles.set(rule.id, title);
    const linked = cases.filter(({ test }) => test.ruleId === rule.id);
    const lines = [
      "# " + title,
      "",
      `\`${rule.id}\` · ${rule.kind}`,
      "",
      note.replace(/^# .+\n+/m, "").trim(),
      "",
      ja ? "## 検証する条件" : "## Contract",
      "",
      rule.assertion,
      "",
      ...(ja
        ? [
            "条件の原文は英語です。具体例と実装上の注意は上の日本語解説を参照してください。",
            "",
          ]
        : []),
      ja ? "## 適用範囲と制限" : "## Scope and limits",
      "",
      `- ${ja ? "国・地域" : "Countries/territories"}: ${rule.scope.countries.join(", ") || (ja ? "地域共通" : "general")}.`,
      `- ${ja ? "操作" : "Operations"}: ${rule.scope.operations.map((op) => "`" + op + "`").join(", ")}.`,
      `- ${ja ? "ルール改訂" : "Rule revision"}: ${rule.revision ?? (ja ? "未指定" : "unspecified")}`,
      `- ${ja ? "期間・版（原文）" : "Period or edition"}: ${rule.scope.period}`,
      "",
      ...rule.exceptions.map((e) => "- " + e),
      "",
      ja
        ? "期間と例外は人が確認するための記録です。linter が自動判定するのは国・操作・参照の整合性です。下記の条件と出典情報は共通の英語台帳から表示しています。"
        : "The linter checks reference, country and operation compatibility. Periods and exceptions require human review.",
      "",
      ja ? "## テスト例" : "## Cases",
      "",
      ja
        ? "入力と期待値は英語版と同じデータです。長い値はケースファイルで確認できます。"
        : "Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.",
      "",
      ja ? "| ケース | 入力 | 期待値 |" : "| Case | Input | Expected |",
      "| --- | --- | --- |",
      ...linked.map(({ file, test }) => {
        const input = JSON.stringify(test.input);
        return `| [${test.id}](${root}cases/${file}) | \`${cell(input.length > 100 ? input.slice(0, 97) + "…" : input)}\` | \`${cell(JSON.stringify(test.expected))}\` |`;
      }),
      "",
      ja ? "## 出典" : "## Sources",
      "",
      ...rule.sources.flatMap((s) => [
        `- [${s.kind}: ${s.section}](${s.url})`,
        `  ${ja ? "確認日" : "Accessed"} ${s.accessed}. ${s.note}`,
        ...(s.edition
          ? [`  ${ja ? "資料の版" : "Source edition"}: ${s.edition}`]
          : []),
        ...(s.contentSha256 ? [`  SHA-256: \`${s.contentSha256}\``] : []),
      ]),
      "",
      ja
        ? "[ルール一覧](index.md) · [検証結果](../results.md)"
        : "[All rules](index.md) · [Understand the results](../results.md)",
      "",
    ];
    const observed = report.results.filter((row) => row.ruleId === rule.id);
    const mismatches = observed.filter((row) => row.state === "mismatch");
    const unsupported = observed.filter((row) => row.state === "unsupported");
    const comparisonPath = ja
      ? "../../comparisons/latest.md"
      : "../comparisons/latest.md";
    const resultLines = [
      ja ? "## 実際に不一致になった例" : "## Observed failures",
      "",
      ja
        ? `公開済みスナップショット ${report.generatedAt.slice(0, 10)} では、このルールは ${observed.length} 比較中、不一致 ${mismatches.length} 件・対象外 ${unsupported.length} 件でした。`
        : `In the published ${report.generatedAt.slice(0, 10)} snapshot, this rule has ${observed.length} comparisons: ${mismatches.length} mismatches and ${unsupported.length} unsupported results.`,
      "",
    ];
    if (mismatches.length) {
      resultLines.push(
        ja
          ? "| サンプル | ライブラリ | 期待値 | 実際の値 |"
          : "| Sample | Adapter | Expected | Observed |",
        "| --- | --- | --- | --- |",
        ...mismatches.map(
          (row) =>
            `| ${row.caseId} | ${row.adapter} | \`${cell(JSON.stringify(row.expected))}\` | \`${cell(JSON.stringify(row.outcome))}\` |`,
        ),
        "",
      );
    } else
      resultLines.push(
        ja
          ? "このスナップショットでは不一致は観測されていません。下の拒否サンプルや上の具体例は、実装で避けるべき思い込みを説明するものです。未検証のライブラリの不具合を意味しません。"
          : "No mismatch was observed in this snapshot. Rejection examples and counterexamples explain the contract; they are not claims of defects in untested libraries.",
        "",
      );
    const rejected = linked.filter(
      ({ test }) =>
        test.expected.kind === "equals" && test.expected.value === false,
    );
    if (rejected.length)
      resultLines.push(
        ja
          ? "このルールで受け付けない入力の例:"
          : "Inputs this contract rejects:",
        "",
        ...rejected
          .slice(0, 3)
          .map(
            ({ file, test }) =>
              `- [${test.id}](${root}cases/${file}): \`${cell(JSON.stringify(test.input).slice(0, 100))}\`${JSON.stringify(test.input).length > 100 ? "…" : ""} → \`false\``,
          ),
        "",
      );
    resultLines.push(
      `[${ja ? "版と設定を含む完全な結果" : "Full report with versions and settings"}](${comparisonPath}).`,
      "",
      ja ? "## 設計ガイドの使い方" : "## Apply the guidance",
      "",
      ja
        ? "下記の一次資料を読み、対象の国・時期・操作が自分の用途に合うか確認してください。形式の検証だけで、実在・所有者・配送可能性まで保証しないでください。プロジェクト固有のポリシーは標準の要件と区別して記録します。"
        : "Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.",
      "",
    );
    const sourceIndex = lines.indexOf(ja ? "## 出典" : "## Sources");
    lines.splice(sourceIndex, 0, ...resultLines);
    await writeFile(`${directory}/${rule.id}.md`, lines.join("\n"));
  }
  const lookupLinks = ja
    ? "[国・地域から探す](countries.md) · [ルールIDから探す](ids.md)"
    : "[Browse by country](countries.md) · [Look up a rule ID](ids.md)";
  const index = [
    lookupLinks,
    "",
    ja ? "# ルールを読む" : "# Explore the rules",
    "",
    ja
      ? `${rules.length}のルールを分野別に読めます。それぞれのページに、理由・具体例・実装上の注意・出典をまとめています。`
      : `${rules.length} rules, explained with concrete examples, implementation advice and sources. Start with the domain you work with.`,
    "",
    ja
      ? "テストが一致しても、その国のすべての値を検証できるとは限りません。各ルールの適用範囲を確認してください。"
      : "A passing case does not establish complete national coverage. Read each rule's scope before adopting its expectations.",
    "",
  ];
  for (const [domain, labels] of Object.entries(domains)) {
    index.push("## " + labels[ja ? 1 : 0], "");
    for (const r of rules.filter((r) => r.id.startsWith(domain + ".")))
      index.push(
        `- [${titles.get(r.id)}](${r.id}.md)${r.scope.countries.length ? " — " + r.scope.countries.join(", ") : ""}`,
      );
    index.push("");
  }
  index.push(
    ja ? "## 更新するには" : "## Maintain a rule",
    "",
    ja
      ? "`rules/catalog.json` とケースを更新し、英語・日本語の `docs/rule-notes/` 解説を揃えてから `node scripts/update-rules.mjs` を実行します。ルールの意味を変える場合は、既存の期待値を黙って上書きしないでください。"
      : "Edit `rules/catalog.json` and its cases, update both explanation files in `docs/rule-notes/`, then run `node scripts/update-rules.mjs`. Generation fails when an explanation is missing. Do not silently change a rule's meaning to make a library pass.",
    "",
    `[${ja ? "共通ルール台帳" : "Shared rule catalog"}](${root}rules/catalog.json)`,
    "",
  );
  await writeFile(directory + "/index.md", index.join("\n"));
  const idLines = [
    ja ? "# ルールID一覧" : "# Rule ID index",
    "",
    lookupLinks,
    "",
    ...[...rules]
      .sort((a, b) => a.id.localeCompare(b.id))
      .map(
        (rule) => `- [\`${rule.id}\`](${rule.id}.md) — ${titles.get(rule.id)}`,
      ),
    "",
  ];
  await writeFile(directory + "/ids.md", idLines.join("\n"));
  const countries = [
    ...new Set(rules.flatMap((rule) => rule.scope.countries)),
  ].sort();
  const countryLines = [
    ja ? "# 国・地域からルールを探す" : "# Rules by country and territory",
    "",
    ja
      ? "国別のケースがあるルールだけを載せています。各国のあらゆるルールを網羅した一覧ではありません。"
      : "These are rules with labeled local cases, not complete national validation profiles.",
    "",
    countries
      .map(
        (code) =>
          `[${countryNames[code]?.[ja ? 1 : 0] ?? code} (${code})](#${code.toLowerCase()})`,
      )
      .join(" · "),
    "",
  ];
  for (const code of countries)
    countryLines.push(
      "## " + code,
      "",
      "**" + (countryNames[code]?.[ja ? 1 : 0] ?? code) + "**",
      "",
      ...rules
        .filter((rule) => rule.scope.countries.includes(code))
        .map(
          (rule) =>
            `- [${titles.get(rule.id)}](${rule.id}.md) — \`${rule.id}\``,
        ),
      "",
    );
  countryLines.push(
    ja ? "## 地域共通" : "## General rules",
    "",
    ...rules
      .filter((rule) => !rule.scope.countries.length)
      .map(
        (rule) => `- [${titles.get(rule.id)}](${rule.id}.md) — \`${rule.id}\``,
      ),
    "",
    ja
      ? "CLI の --region は指定国のみを選びます。地域共通のケースを含める場合は --include-global を付けます。"
      : "CLI --region selects the named country only. Add --include-global to include general cases.",
    "",
  );
  await writeFile(directory + "/countries.md", countryLines.join("\n"));
}
