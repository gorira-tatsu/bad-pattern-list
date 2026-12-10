import { csvAdapters } from "./adapters-csv.js";
import { jsonAdapters } from "./adapters-json.js";
import { decimalAdapters } from "./adapters-decimal.js";
import { identifierAdapters } from "./adapters-identifier.js";
import type { Case, Outcome, Domain } from "./schema.js";

export type Adapter = {
  id: string;
  domain: Domain;
  package: string | null;
  settings: string;
  lineage: string;
  execute: (test: Case) => Promise<Outcome>;
};
function unsupported(): Outcome {
  return {
    kind: "unsupported",
    reason: "This adapter does not implement this domain",
  };
}
function instantInput(input: string): string {
  if (!/T.*(?:Z|[+-]\d{2}:\d{2})$/.test(input))
    throw new Error(
      "Epoch conversion requires an ISO datetime with an explicit offset",
    );
  return input;
}
function epochValue(value: number): Outcome {
  if (!Number.isFinite(value))
    throw new Error("Invalid instant for epoch conversion");
  return { kind: "value", value };
}
async function temporal(test: Case): Promise<Outcome> {
  const { Temporal } = await import("@js-temporal/polyfill");
  if (test.domain !== "date") return unsupported();
  if (test.operation === "epoch-milliseconds")
    return epochValue(
      Temporal.Instant.from(instantInput(test.input)).epochMilliseconds,
    );
  if (test.operation === "validate-date") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(test.input))
      return { kind: "value", value: false };
    try {
      return {
        kind: "value",
        value: Temporal.PlainDate.from(test.input).toString() === test.input,
      };
    } catch (error) {
      if (error instanceof RangeError) return { kind: "value", value: false };
      throw error;
    }
  }
  const start = Temporal.ZonedDateTime.from(
    test.input + "[" + test.context.timeZone + "]",
  );
  const end = start.add(
    test.operation === "calendar-day-hours" ? { days: 1 } : { hours: 24 },
  );
  return {
    kind: "value",
    value:
      Number(end.epochNanoseconds - start.epochNanoseconds) / 3_600_000_000_000,
  };
}
async function luxon(test: Case): Promise<Outcome> {
  const { DateTime } = await import("luxon");
  if (test.domain !== "date") return unsupported();
  if (test.operation === "epoch-milliseconds")
    return epochValue(
      DateTime.fromISO(instantInput(test.input), { setZone: true }).toMillis(),
    );
  if (test.operation === "validate-date") {
    const dt = DateTime.fromISO(test.input, { zone: "UTC" });
    return {
      kind: "value",
      value:
        /^\d{4}-\d{2}-\d{2}$/.test(test.input) &&
        dt.isValid &&
        dt.toISODate() === test.input,
    };
  }
  const start = DateTime.fromISO(test.input, { zone: test.context.timeZone });
  if (!start.isValid)
    throw new Error(start.invalidExplanation ?? "Invalid date or timezone");
  const end = start.plus(
    test.operation === "calendar-day-hours" ? { days: 1 } : { hours: 24 },
  );
  return { kind: "value", value: end.diff(start, "hours").hours };
}
async function dayjs(test: Case): Promise<Outcome> {
  if (test.domain !== "date") return unsupported();
  if (!["validate-date", "epoch-milliseconds"].includes(test.operation))
    return {
      kind: "unsupported",
      reason:
        "This Day.js adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented",
    };
  const { default: dayjs } = await import("dayjs");
  const { default: utc } = await import("dayjs/plugin/utc.js");
  dayjs.extend(utc);
  if (test.operation === "epoch-milliseconds")
    return epochValue(dayjs.utc(instantInput(test.input)).valueOf());
  const { default: customParseFormat } =
    await import("dayjs/plugin/customParseFormat.js");
  dayjs.extend(customParseFormat);
  return {
    kind: "value",
    value:
      /^\d{4}-\d{2}-\d{2}$/.test(test.input) &&
      dayjs.utc(test.input, "YYYY-MM-DD", true).isValid(),
  };
}
async function dateFns(test: Case): Promise<Outcome> {
  if (test.domain !== "date") return unsupported();
  if (!["validate-date", "epoch-milliseconds"].includes(test.operation))
    return {
      kind: "unsupported",
      reason:
        "This date-fns adapter covers date validation and explicit-offset instants; timezone arithmetic is not implemented",
    };
  const { parseISO } = await import("date-fns/parseISO");
  if (test.operation === "epoch-milliseconds") {
    const { getTime } = await import("date-fns/getTime");
    return epochValue(getTime(parseISO(instantInput(test.input))));
  }
  const { isValid } = await import("date-fns/isValid");
  return {
    kind: "value",
    value:
      /^\d{4}-\d{2}-\d{2}$/.test(test.input) && isValid(parseISO(test.input)),
  };
}
export const adapters: Adapter[] = [
  ...csvAdapters,
  ...jsonAdapters,
  ...decimalAdapters,
  ...identifierAdapters,
  {
    id: "native-json",
    domain: "name",
    package: null,
    settings:
      "JSON stringify/parse roundtrip; nonempty means input.length > 0; no trimming",
    lineage: "Node.js standard APIs; NOT a name validator",
    async execute(test) {
      if (test.domain !== "name") return unsupported();
      return {
        kind: "value",
        value:
          test.operation === "preserve"
            ? JSON.parse(JSON.stringify(test.input))
            : test.input.length > 0,
      };
    },
  },
  {
    id: "native-date",
    domain: "date",
    package: null,
    settings:
      "Strict ISO YYYY-MM-DD validity; arithmetic only in UTC/Etc/UTC; explicit-offset instant to epoch milliseconds",
    lineage: "Node.js Date; no timezone engine",
    async execute(test) {
      if (test.domain !== "date") return unsupported();
      if (test.operation === "epoch-milliseconds")
        return epochValue(Date.parse(instantInput(test.input)));
      if (test.operation === "validate-date") {
        const value = Date.parse(test.input + "T00:00:00Z");
        return {
          kind: "value",
          value:
            /^\d{4}-\d{2}-\d{2}$/.test(test.input) &&
            Number.isFinite(value) &&
            new Date(value).toISOString().slice(0, 10) === test.input,
        };
      }
      if (!["UTC", "Etc/UTC"].includes(test.context.timeZone))
        return {
          kind: "unsupported",
          reason:
            "Native Date adapter supports arithmetic only in UTC; install temporal or luxon for IANA timezones",
        };
      if (
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?$/.test(test.input)
      )
        throw new Error("Expected a local ISO datetime without an offset");
      const start = new Date(test.input + "Z");
      if (
        !Number.isFinite(start.getTime()) ||
        start.toISOString().slice(0, 16) !== test.input.slice(0, 16)
      )
        throw new Error("Invalid local date/time");
      const end = new Date(start);
      if (test.operation === "calendar-day-hours")
        end.setUTCDate(end.getUTCDate() + 1);
      else end.setTime(end.getTime() + 86400000);
      return {
        kind: "value",
        value: (end.getTime() - start.getTime()) / 3600000,
      };
    },
  },
  {
    id: "libphonenumber-js",
    domain: "phone",
    package: "libphonenumber-js",
    settings: "max metadata; extract:false; explicit default country",
    lineage: "Google numbering metadata; independent JavaScript implementation",
    async execute(test) {
      if (test.domain !== "phone") return unsupported();
      const { parsePhoneNumberFromString, getCountries } =
        await import("libphonenumber-js/max");
      const country = getCountries().find(
        (country) => country === test.context.country,
      );
      if (test.context.country && !country)
        throw new Error("Unsupported country code: " + test.context.country);
      const phone = parsePhoneNumberFromString(test.input, {
        defaultCountry: country,
        extract: false,
      });
      if (test.operation === "validate")
        return { kind: "value", value: phone?.isValid() ?? false };
      return {
        kind: "value",
        value: phone
          ? test.operation === "e164"
            ? phone.number
            : phone.formatNational()
          : null,
      };
    },
  },
  {
    id: "awesome-phonenumber",
    domain: "phone",
    package: "awesome-phonenumber",
    settings:
      "default parser; explicit regionCode; E.164/national output if exposed",
    lineage: "Google libphonenumber code and metadata",
    async execute(test) {
      if (test.domain !== "phone") return unsupported();
      const { parsePhoneNumber } = await import("awesome-phonenumber");
      const phone = parsePhoneNumber(test.input, {
        regionCode: test.context.country,
      });
      if (test.operation === "validate")
        return { kind: "value", value: phone.valid };
      return {
        kind: "value",
        value:
          test.operation === "e164"
            ? (phone.number?.e164 ?? null)
            : (phone.number?.national ?? null),
      };
    },
  },
  {
    id: "temporal",
    domain: "date",
    package: "@js-temporal/polyfill",
    settings:
      "ISO calendar; compatible DST disambiguation; strict YYYY-MM-DD validation; explicit-offset instant to epoch milliseconds",
    lineage: "Temporal polyfill; host Intl timezone data",
    execute: temporal,
  },
  {
    id: "luxon",
    domain: "date",
    package: "luxon",
    settings:
      "explicit timezone; strict YYYY-MM-DD validation; default DST handling; explicit-offset instant to epoch milliseconds",
    lineage: "Luxon; host Intl timezone data",
    execute: luxon,
  },
  {
    id: "dayjs",
    domain: "date",
    package: "dayjs",
    settings:
      "UTC and CustomParseFormat plugins bundled with Day.js; strict YYYY-MM-DD parsing; explicit-offset instants via valueOf(); timezone arithmetic unsupported",
    lineage:
      "Day.js; strict parser and native Date-backed epoch representation",
    execute: dayjs,
  },
  {
    id: "date-fns",
    domain: "date",
    package: "date-fns",
    settings:
      "YYYY-MM-DD syntax gate then parseISO/isValid; explicit-offset parseISO/getTime; timezone arithmetic unsupported",
    lineage: "date-fns parseISO; native Date-backed epoch representation",
    execute: dateFns,
  },
  {
    id: "validator-email",
    domain: "email",
    package: "validator",
    settings:
      "isEmail: allow_display_name:false, allow_utf8_local_part:false, require_tld:false, allow_ip_domain:false, ignore_max_length:false; no DNS",
    lineage:
      "validator.js email validator; application options recorded explicitly",
    async execute(test) {
      if (test.domain !== "email") return unsupported();
      const { default: validator } = await import("validator");
      return {
        kind: "value",
        value: validator.isEmail(test.input, {
          allow_display_name: false,
          allow_utf8_local_part: false,
          require_tld: false,
          allow_ip_domain: false,
          ignore_max_length: false,
        }),
      };
    },
  },
  {
    id: "zod-email",
    domain: "email",
    package: "zod",
    settings:
      "z.string().email() default practical email pattern; no custom regex, length gate, or DNS",
    lineage:
      "Zod practical email syntax policy, not a complete SMTP mailbox grammar",
    async execute(test) {
      if (test.domain !== "email") return unsupported();
      const { z } = await import("zod");
      return {
        kind: "value",
        value: z.string().email().safeParse(test.input).success,
      };
    },
  },
  {
    id: "valibot-email",
    domain: "email",
    package: "valibot",
    settings:
      "pipe(string(), email()) default common-address pattern; no custom regex, length gate, or DNS",
    lineage:
      "Valibot common email syntax policy, not a complete SMTP mailbox grammar",
    async execute(test) {
      if (test.domain !== "email") return unsupported();
      const v = await import("valibot");
      return {
        kind: "value",
        value: v.safeParse(v.pipe(v.string(), v.email()), test.input).success,
      };
    },
  },
  {
    id: "yup-email",
    domain: "email",
    package: "yup",
    settings:
      "string().email().isValid(input, { strict: true }); optional empty string retained; no required(), custom regex, length gate, or DNS",
    lineage:
      "Yup HTML form email syntax policy, not a complete SMTP mailbox grammar",
    async execute(test) {
      if (test.domain !== "email") return unsupported();
      const { string } = await import("yup");
      return {
        kind: "value",
        value: await string().email().isValid(test.input, { strict: true }),
      };
    },
  },
  {
    id: "zod",
    domain: "name",
    package: "zod",
    settings:
      "z.string() for preserve; z.string().min(1) for nonempty; no trimming",
    lineage: "Generic string schema; NOT a name validator",
    async execute(test) {
      if (test.domain !== "name") return unsupported();
      const { z } = await import("zod");
      return {
        kind: "value",
        value:
          test.operation === "preserve"
            ? z.string().parse(test.input)
            : z.string().min(1).safeParse(test.input).success,
      };
    },
  },
  {
    id: "valibot",
    domain: "name",
    package: "valibot",
    settings:
      "string() for preserve; pipe(string(),minLength(1)) for nonempty; no trimming",
    lineage: "Generic string schema; NOT a name validator",
    async execute(test) {
      if (test.domain !== "name") return unsupported();
      const v = await import("valibot");
      return {
        kind: "value",
        value:
          test.operation === "preserve"
            ? v.parse(v.string(), test.input)
            : v.safeParse(v.pipe(v.string(), v.minLength(1)), test.input)
                .success,
      };
    },
  },
];
