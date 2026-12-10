# Validate a strict Gregorian full-date

`date.full-date-gregorian` · policy

## Why this matters

A date that looks like `YYYY-MM-DD` can still be impossible. A simple digit pattern accepts February 30, while some date constructors repair out-of-range fields instead of rejecting them. Conversely, an API that accepts many ISO representations may accept a timestamp where your field contract requires a date only.

## What to do

Check both the selected grammar and Gregorian calendar validity. Define whether year zero, expanded years, and surrounding whitespace belong in your contract. This rule deliberately requires four year digits and two digits for the month and day. Its rejection of other formats does not make those formats universally invalid. Keep a date-only value distinct from an instant with a timezone. The [date evidence](../evidence/date.md) explains the format choice and leap-year rule.

## Read the example

`date.boundary-feb-30` supplies `"2024-02-30"` and expects `false`. Although 2024 is a leap year, February still has only 29 days. A parser that silently returns a date in March has changed the input rather than validated it.

## Contract

Accept exactly the four-digit year, two-digit month, and two-digit day full-date grammar with valid proleptic Gregorian calendar fields.

## Scope and limits

- Countries/territories: general.
- Operations: `validate-date`.
- Rule revision: 1
- Period or edition: RFC 3339 (July 2002), sections 5.6-5.7 and Appendix C; version 1 project format selection.

- A bare date is not a complete RFC 3339 timestamp.
- Rejecting expanded years, timestamps, slash notation, or surrounding spaces is this operation contract, not a judgment about every ISO 8601 format.
- Year zero uses the proleptic Gregorian convention.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [date.boundary-day-zero](../../cases/date-boundaries.json) | `"2024-01-00"` | `{"kind":"equals","value":false}` |
| [date.boundary-day-one](../../cases/date-boundaries.json) | `"2024-01-01"` | `{"kind":"equals","value":true}` |
| [date.boundary-day-31](../../cases/date-boundaries.json) | `"2024-01-31"` | `{"kind":"equals","value":true}` |
| [date.boundary-day-32](../../cases/date-boundaries.json) | `"2024-01-32"` | `{"kind":"equals","value":false}` |
| [date.boundary-month-zero](../../cases/date-boundaries.json) | `"2024-00-01"` | `{"kind":"equals","value":false}` |
| [date.boundary-month-12](../../cases/date-boundaries.json) | `"2024-12-01"` | `{"kind":"equals","value":true}` |
| [date.boundary-feb-28](../../cases/date-boundaries.json) | `"2023-02-28"` | `{"kind":"equals","value":true}` |
| [date.boundary-feb-30](../../cases/date-boundaries.json) | `"2024-02-30"` | `{"kind":"equals","value":false}` |
| [date.boundary-year-0000](../../cases/date-boundaries.json) | `"0000-02-29"` | `{"kind":"equals","value":true}` |
| [date.boundary-year-9999](../../cases/date-boundaries.json) | `"9999-12-31"` | `{"kind":"equals","value":true}` |
| [date.boundary-year-five-digits](../../cases/date-boundaries.json) | `"10000-01-01"` | `{"kind":"equals","value":false}` |
| [date.boundary-year-negative](../../cases/date-boundaries.json) | `"-0001-01-01"` | `{"kind":"equals","value":false}` |
| [date.boundary-missing-zero](../../cases/date-boundaries.json) | `"2024-1-01"` | `{"kind":"equals","value":false}` |
| [date.boundary-trailing-space](../../cases/date-boundaries.json) | `"2024-01-01 "` | `{"kind":"equals","value":false}` |
| [date.boundary-timestamp-in-date](../../cases/date-boundaries.json) | `"2024-01-01T00:00:00Z"` | `{"kind":"equals","value":false}` |
| [date.leap-2024](../../cases/date.json) | `"2024-02-29"` | `{"kind":"equals","value":true}` |
| [date.not-leap-2023](../../cases/date.json) | `"2023-02-29"` | `{"kind":"equals","value":false}` |
| [date.century-1900](../../cases/date.json) | `"1900-02-29"` | `{"kind":"equals","value":false}` |
| [date.century-2000](../../cases/date.json) | `"2000-02-29"` | `{"kind":"equals","value":true}` |
| [date.april-31](../../cases/date.json) | `"2024-04-31"` | `{"kind":"equals","value":false}` |
| [date.month-13](../../cases/date.json) | `"2024-13-01"` | `{"kind":"equals","value":false}` |
| [date.ambiguous-slashes](../../cases/date.json) | `"03/04/2024"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 110 comparisons: 1 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| date.boundary-year-0000 | dayjs | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |

Inputs this contract rejects:

- [date.boundary-day-zero](../../cases/date-boundaries.json): `"2024-01-00"` → `false`
- [date.boundary-day-32](../../cases/date-boundaries.json): `"2024-01-32"` → `false`
- [date.boundary-month-zero](../../cases/date-boundaries.json): `"2024-00-01"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: RFC 3339 sections 5.6-5.7 and Appendix C](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)
  Accessed 2026-12-10. The selected full-date production uses four year digits and bounded month/day fields. Calendar validity also depends on the month and Gregorian leap-year rule.
- [policy: Project policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/date.md#project-policy)
  Accessed 2026-12-10. validate-date selects RFC 3339 full-date syntax with invalid dates rejected; calendar-day-hours adds one local date day; elapsed-day-hours adds 24 elapsed hours.
- [standard: Section 2: Gregorian calendar; Appendix C: leap years](https://www.rfc-editor.org/rfc/rfc3339.html#section-2)
  Accessed 2026-12-10. A Gregorian leap year is divisible by four, except centuries must also be divisible by 400.
- [standard: Section 5.7: Restrictions](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7)
  Accessed 2026-12-10. The month table limits April to 30 days and February to 28 or 29 according to leap-year status.
- [standard: Section 5.6: full-date, date-month, date-mday](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)
  Accessed 2026-12-10. full-date uses four-digit year, hyphen, two-digit month, hyphen, two-digit day; month range is 01 through 12.

[All rules](index.md) · [Understand the results](../results.md)
