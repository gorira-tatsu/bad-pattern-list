import type { Adapter } from "./adapters.js";

function decimalText(value: string): string {
  if (!/^-?(?:0|[1-9]\d{0,19})(?:\.\d{1,20})?(?![\s\S])/.test(value))
    throw new Error(
      "Expected a plain decimal string with at most 20 integer and 20 fractional digits",
    );
  return value;
}

export const decimalAdapters: Adapter[] = [
  {
    id: "native-number",
    domain: "decimal",
    package: null,
    settings:
      "Number conversion then addition/String; toFixed for half-up only; plain decimal input limited to 20 integer and 20 fractional digits",
    lineage: "ECMAScript binary64 Number; not exact decimal arithmetic",
    async execute(test) {
      if (test.domain !== "decimal")
        return { kind: "unsupported", reason: "Expected a decimal case" };
      const value = Number(decimalText(test.input));
      if (test.operation === "decimal-add")
        return {
          kind: "value",
          value: String(value + Number(decimalText(test.context.operand))),
        };
      if (test.context.rounding !== "half-up")
        return {
          kind: "unsupported",
          reason:
            "Native toFixed has no selectable half-even or toward-zero rounding mode",
        };
      return {
        kind: "value",
        value: value.toFixed(test.context.decimalPlaces),
      };
    },
  },
  {
    id: "decimal-js",
    domain: "decimal",
    package: "decimal.js",
    settings:
      "Decimal.clone({precision:50}); string inputs; plus().toFixed() or toFixed(decimalPlaces, explicit rounding); 20 integer and 20 fractional digit limits",
    lineage: "decimal.js arbitrary-precision decimal arithmetic",
    async execute(test) {
      if (test.domain !== "decimal")
        return { kind: "unsupported", reason: "Expected a decimal case" };
      const { Decimal } = await import("decimal.js");
      const D = Decimal.clone({ precision: 50 });
      const value = new D(decimalText(test.input));
      if (test.operation === "decimal-add")
        return {
          kind: "value",
          value: value.plus(decimalText(test.context.operand)).toFixed(),
        };
      const modes = {
        "half-up": D.ROUND_HALF_UP,
        "half-even": D.ROUND_HALF_EVEN,
        down: D.ROUND_DOWN,
      } as const;
      return {
        kind: "value",
        value: value.toFixed(
          test.context.decimalPlaces,
          modes[test.context.rounding],
        ),
      };
    },
  },
];
