# SMTP local-part octet boundary

`email.smtp-local-length` · standard

## Why this matters

A syntactically well-formed local-part can still exceed the selected SMTP length limit. Checking only the full address length misses that independent boundary. The limit is expressed in octets, not displayed characters or JavaScript UTF-16 code units, so a length check copied from an ASCII fixture is not automatically correct for internationalized email.

## What to do

Validate local-part syntax and the applicable byte limit as separate requirements. These cases deliberately use only ASCII so that the character count and octet count agree. Test the exact limit and one byte beyond it; do not truncate a local-part to fit, because that changes the mailbox. A different SMTPUTF8 contract needs its own evidence and fixtures. See the [email length evidence](../evidence/email.md).

## Read the example

`email.local-65` constructs its input as `"a".repeat(65) + "@example.com"` and expects `false`. The neighboring `email.local-64` uses 64 letters and expects `true`. Neither result makes a claim about whether the synthetic address can receive mail.

## Contract

The selected unextended SMTP local-part must fit within 64 octets; ASCII fixtures test the exact limit and one octet above it.

## Scope and limits

- Countries/territories: general.
- Operations: `validate-email`.
- Rule revision: 1
- Period or edition: RFC 5321 section 4.5.3.1.1, October 2008.

- Octets are not JavaScript UTF-16 code units.
- These cases do not exercise SMTPUTF8 extensions.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [email.local-64](../../cases/email.json) | `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@example.com"` | `{"kind":"equals","value":true}` |
| [email.local-65](../../cases/email.json) | `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@example.com"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 8 comparisons: 3 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| email.local-65 | zod-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.local-65 | valibot-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.local-65 | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

Inputs this contract rejects:

- [email.local-65](../../cases/email.json): `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@example.com"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: RFC 5321 section 4.5.3.1.1 Local-part](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.1)
  Accessed 2026-12-10. The SMTP local-part limit is 64 octets. These fixtures use ASCII, so octets equal character count.

[All rules](index.md) · [Understand the results](../results.md)
