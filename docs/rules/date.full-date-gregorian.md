# Validate a strict Gregorian full-date

`date.full-date-gregorian` · policy

Accept exactly the four-digit year, two-digit month, and two-digit day full-date grammar with valid proleptic Gregorian calendar fields.

## Scope

- Countries/territories: geographically general.
- Operations: `validate-date`.
- Period or edition: RFC 3339 (July 2002), sections 5.6-5.7 and Appendix C; version 1 project format selection.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- A bare date is not a complete RFC 3339 timestamp.
- Rejecting expanded years, timestamps, slash notation, or surrounding spaces is this operation contract, not a judgment about every ISO 8601 format.
- Year zero uses the proleptic Gregorian convention.

## Evidence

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

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [date.boundary-day-zero](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-day-one](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-day-31](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-day-32](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-month-zero](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-month-12](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-feb-28](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-feb-30](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-year-0000](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-year-9999](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-year-five-digits](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-year-negative](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-missing-zero](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-trailing-space](../../cases/date-boundaries.json) | general | validate-date |
| [date.boundary-timestamp-in-date](../../cases/date-boundaries.json) | general | validate-date |
| [date.leap-2024](../../cases/date.json) | general | validate-date |
| [date.not-leap-2023](../../cases/date.json) | general | validate-date |
| [date.century-1900](../../cases/date.json) | general | validate-date |
| [date.century-2000](../../cases/date.json) | general | validate-date |
| [date.april-31](../../cases/date.json) | general | validate-date |
| [date.month-13](../../cases/date.json) | general | validate-date |
| [date.ambiguous-slashes](../../cases/date.json) | general | validate-date |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
