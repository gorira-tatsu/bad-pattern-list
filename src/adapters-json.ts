import type { Adapter } from "./adapters.js";

function integerToken(input: string): string {
  if (!/^-?(?:0|[1-9][0-9]*)$/.test(input) || input.trim() !== input)
    throw new Error(
      "parse-integer requires one bare JSON integer token without whitespace, fraction, or exponent",
    );
  return input;
}

export const jsonAdapters: Adapter[] = [
  {
    id: "native-json-number",
    domain: "json",
    package: null,
    settings:
      "JSON.parse bare integer; BigInt(parsed Number).toString() renders the already-parsed integer exactly, without recovering rounded digits; -0 becomes 0",
    lineage:
      "Node.js JSON.parse and binary64 Number; BigInt used only after parsing for exact decimal output",
    async execute(test) {
      if (test.domain !== "json")
        return {
          kind: "unsupported",
          reason: "This adapter implements only JSON integer parsing",
        };
      const parsed: unknown = JSON.parse(integerToken(test.input));
      if (
        typeof parsed !== "number" ||
        !Number.isFinite(parsed) ||
        !Number.isInteger(parsed)
      )
        throw new Error("JSON.parse did not produce a finite integer Number");
      return { kind: "value", value: BigInt(parsed).toString() };
    },
  },
  {
    id: "lossless-json",
    domain: "json",
    package: "lossless-json",
    settings:
      "parse() default LosslessNumber; BigInt(parsed.value).toString() renders the preserved integer text canonically; -0 becomes 0; no Number conversion",
    lineage:
      "lossless-json default string-backed numeric parser; no shared native JSON numeric parser",
    async execute(test) {
      if (test.domain !== "json")
        return {
          kind: "unsupported",
          reason: "This adapter implements only JSON integer parsing",
        };
      const { parse, isLosslessNumber } = await import("lossless-json");
      const parsed: unknown = parse(integerToken(test.input));
      if (!isLosslessNumber(parsed))
        throw new Error("lossless-json did not produce a LosslessNumber");
      return { kind: "value", value: BigInt(parsed.value).toString() };
    },
  },
];
