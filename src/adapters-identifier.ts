import type { Adapter } from "./adapters.js";

function validLei(input: string): boolean {
  if (input.length !== 20 || !/^[A-Z0-9]{4}00[A-Z0-9]{12}[0-9]{2}$/.test(input))
    return false;
  const digits =
    input
      .slice(0, 18)
      .replace(/[A-Z]/g, (letter) => String(letter.charCodeAt(0) - 55)) + "00";
  let remainder = 0;
  for (const digit of digits) remainder = (remainder * 10 + Number(digit)) % 97;
  return input.slice(18) === String(98 - remainder).padStart(2, "0");
}

function validJapaneseCorporateNumber(input: string): boolean {
  if (input.length !== 13 || !/^[0-9]{13}$/.test(input)) return false;
  let total = 0;
  for (let i = 1; i < input.length; i++) {
    total += Number(input[i]) * (i % 2 === 1 ? 2 : 1);
  }
  return Number(input[0]) === 9 - (total % 9);
}

export const identifierAdapters: Adapter[] = [
  {
    id: "native-identifier",
    domain: "identifier",
    package: null,
    settings:
      "Strict ASCII raw input; LEI ROC 00 reserved positions and computed MOD 97-10 digits; Japanese 13-digit checksum; no registry lookup",
    lineage:
      "Project reference arithmetic from ROC, ISO 7064 procedure, and NTA",
    async execute(test) {
      if (test.domain !== "identifier")
        return {
          kind: "unsupported",
          reason: "This adapter checks identifiers",
        };
      return {
        kind: "value",
        value:
          test.operation === "validate-lei"
            ? validLei(test.input)
            : validJapaneseCorporateNumber(test.input),
      };
    },
  },
  {
    id: "parse-lei",
    domain: "identifier",
    package: "@credentum/parse-lei",
    settings:
      "isValidLEI(input) unchanged; library trims and uppercases; does not enforce reserved 00 positions; no registry lookup",
    lineage: "Independent JavaScript MOD 97-10 implementation",
    async execute(test) {
      if (test.domain !== "identifier" || test.operation !== "validate-lei")
        return {
          kind: "unsupported",
          reason:
            "parse-lei implements LEI checks only, not Japanese corporate numbers",
        };
      const { isValidLEI } = await import("@credentum/parse-lei");
      return { kind: "value", value: isValidLEI(test.input) };
    },
  },
];
