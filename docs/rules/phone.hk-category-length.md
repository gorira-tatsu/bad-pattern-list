# Apply category-specific Hong Kong lengths

`phone.hk-category-length` · official

Reject the selected 210 fixed-category input outside eight digits, and the selected 9003 mass-calling input above eight digits.

## Scope

- Countries/territories: HK.
- Operations: `validate`.
- Period or edition: OFCA numbering plan issue December 1, 2026, page 16 and FAQ (7).

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Hong Kong numbers are not universally eight digits across every service category.
- The mutable source URL must be checked for edition changes.
- Invalid boundary fixtures do not establish positive subscriber coverage.

## Evidence

- [official: Issue 1.12.2026, last update 30.11.2026; page 16, Allocation/Assignment table, row 2100-0000 to 2109-9999](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf)
  Accessed 2026-12-10. The selected fixed-line category uses eight national digits. Other Hong Kong categories can have different lengths.
- [policy: Scope](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone-asia-na.md#scope)
  Accessed 2026-12-10. Validate the complete conventional subscriber-number field. Normalization produces +country-code and national significant digits; no ownership or reachability claim.
- [official: Issue 1.12.2026, FAQ (7), page 4: 900-prefixed Infoline rules, S=3](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf)
  Accessed 2026-12-10. 9003 mass-calling numbers have at most eight digits; the broader 900 category is not uniformly eight digits.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.hk-fixed-one-short](../../cases/phone-asia-na.json) | HK | validate |
| [phone.hk-fixed-one-long](../../cases/phone-asia-na.json) | HK | validate |
| [phone.hk-mass-calling-one-long](../../cases/phone-asia-na.json) | HK | validate |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
