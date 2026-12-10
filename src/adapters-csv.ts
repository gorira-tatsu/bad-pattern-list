import type { Adapter } from "./adapters.js";

export const csvAdapters: Adapter[] = [
  {
    id: "csv-parse",
    domain: "csv",
    package: "csv-parse",
    settings:
      "sync parse; delimiter comma; record_delimiter CRLF; columns:false; cast:false; trim:false; skip_empty_lines:false; return JSON-encoded string rows",
    lineage: "Adaltas csv-parse; RFC 4180-style string-table comparison",
    async execute(test) {
      if (test.domain !== "csv")
        return {
          kind: "unsupported",
          reason: "This adapter implements only CSV string-table parsing",
        };
      const { parse } = await import("csv-parse/sync");
      const rows = parse(test.input, {
        delimiter: ",",
        record_delimiter: "\r\n",
        columns: false,
        cast: false,
        trim: false,
        skip_empty_lines: false,
      });
      return { kind: "value", value: JSON.stringify(rows) };
    },
  },
  {
    id: "papaparse",
    domain: "csv",
    package: "papaparse",
    settings:
      "parse string; delimiter comma; newline CRLF; header:false; dynamicTyping:false; skipEmptyLines:false; no transforms; return JSON-encoded string rows; parse errors fail",
    lineage: "Papa Parse; RFC 4180-style string-table comparison",
    async execute(test) {
      if (test.domain !== "csv")
        return {
          kind: "unsupported",
          reason: "This adapter implements only CSV string-table parsing",
        };
      const { default: Papa } = await import("papaparse");
      const parsed = Papa.parse<string[]>(test.input, {
        delimiter: ",",
        newline: "\r\n",
        header: false,
        dynamicTyping: false,
        skipEmptyLines: false,
      });
      if (parsed.errors.length)
        throw new Error(
          parsed.errors
            .map((error) => `${error.code}: ${error.message}`)
            .join("; "),
        );
      return { kind: "value", value: JSON.stringify(parsed.data) };
    },
  },
];
