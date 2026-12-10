import { hash, readInput } from "./io.js";
import { parseReport, type Row } from "./runner.js";

export async function compareReports(path: string, after: string) {
  const beforeReport = parseReport(JSON.parse(await readInput(path)));
  const afterReport = parseReport(JSON.parse(await readInput(after)));
  const resultKey = (row: Row) => row.caseId + "/" + row.adapter;
  const indexResults = (report: typeof beforeReport) => {
    const map = new Map<string, Row>();
    for (const row of report.results) {
      if (map.has(resultKey(row)))
        throw new Error("Duplicate result: " + resultKey(row));
      map.set(resultKey(row), row);
    }
    return map;
  };
  const before = indexResults(beforeReport);
  const afterResults = indexResults(afterReport);
  const changes = [];
  for (const id of new Set([...before.keys(), ...afterResults.keys()])) {
    const previous = before.get(id);
    const current = afterResults.get(id);
    if (!previous || !current)
      changes.push({
        id,
        kind: previous ? "removed" : "added",
        before: previous ?? null,
        after: current ?? null,
      });
    else if (
      previous.caseHash !== current.caseHash ||
      previous.ruleId !== current.ruleId
    )
      changes.push({
        id,
        kind: "case-changed",
        before: previous,
        after: current,
      });
    else if (
      hash([previous.state, previous.expected, previous.outcome]) !==
      hash([current.state, current.expected, current.outcome])
    )
      changes.push({
        id,
        kind: "behavior-changed",
        before: previous,
        after: current,
      });
  }
  const configurationChanged =
    hash(beforeReport.adapters) !== hash(afterReport.adapters);
  const environmentChanged =
    hash(beforeReport.environment) !== hash(afterReport.environment);
  const lockChanged = beforeReport.lockHash !== afterReport.lockHash;
  const buildChanged = beforeReport.buildHash !== afterReport.buildHash;
  const rulesChanged =
    beforeReport.rulesHash !== afterReport.rulesHash ||
    hash(beforeReport.rules) !== hash(afterReport.rules);
  return {
    configurationChanged,
    environmentChanged,
    lockChanged,
    buildChanged,
    rulesChanged,
    changes,
  };
}

export function hasReportChanges(
  result: Awaited<ReturnType<typeof compareReports>>,
) {
  return (
    result.changes.length > 0 ||
    result.configurationChanged ||
    result.environmentChanged ||
    result.lockChanged ||
    result.buildChanged ||
    result.rulesChanged
  );
}
