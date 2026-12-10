# SMTP local-part octet boundary

`email.smtp-local-length` · standard

The selected unextended SMTP local-part must fit within 64 octets; ASCII fixtures test the exact limit and one octet above it.

## Scope

- Countries/territories: geographically general.
- Operations: `validate-email`.
- Period or edition: RFC 5321 section 4.5.3.1.1, October 2008.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Octets are not JavaScript UTF-16 code units.
- These cases do not exercise SMTPUTF8 extensions.

## Evidence

- [standard: RFC 5321 section 4.5.3.1.1 Local-part](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.1)
  Accessed 2026-12-10. The SMTP local-part limit is 64 octets. These fixtures use ASCII, so octets equal character count.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [email.local-64](../../cases/email.json) | general | validate-email |
| [email.local-65](../../cases/email.json) | general | validate-email |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
