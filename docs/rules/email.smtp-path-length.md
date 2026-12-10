# SMTP path octet boundary

`email.smtp-path-length` · standard

## Why this matters

Passing the local-part and individual domain-label checks does not guarantee that the complete mailbox fits the SMTP path representation. The selected non-source-routed path surrounds the mailbox with angle brackets. Those two punctuation bytes consume part of the 256-octet path allowance, leaving 254 octets for the mailbox text.

## What to do

Apply the total length check as well as the component checks. Count the representation actually sent over the interface, including its required punctuation. Keep this derivation tied to the selected path form rather than presenting 254 as a universal limit for every email-related field. These ASCII fixtures do not exercise source routes or delivery. See the [SMTP path evidence](../evidence/email.md).

## Read the example

`email.mailbox-255` uses `"a".repeat(64) + "@" + "b".repeat(63) + "." + "c".repeat(63) + "." + "d".repeat(50) + ".example.com"` and expects `false`. Each selected component fits its own bound, but the 255-byte mailbox plus angle brackets requires 257 bytes.

## Contract

A non-source-routed mailbox inside angle brackets must fit the 256-octet SMTP path limit, leaving at most 254 octets for the mailbox text.

## Scope and limits

- Countries/territories: general.
- Operations: `validate-email`.
- Rule revision: 1
- Period or edition: RFC 5321 sections 4.1.2 and 4.5.3.1.3, October 2008.

- The derivation applies to this path representation; source routes consume additional space.
- Delivery remains untested.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [email.mailbox-254](../../cases/email.json) | `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb…` | `{"kind":"equals","value":true}` |
| [email.mailbox-255](../../cases/email.json) | `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb…` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 8 comparisons: 3 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| email.mailbox-255 | zod-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.mailbox-255 | valibot-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.mailbox-255 | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

Inputs this contract rejects:

- [email.mailbox-255](../../cases/email.json): `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb`… → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: RFC 5321 sections 4.1.2 Path and 4.5.3.1.3 Path limit](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.3)
  Accessed 2026-12-10. A path is at most 256 octets including punctuation. The selected non-source-routed mailbox leaves 254 octets after its enclosing angle brackets.

[All rules](index.md) · [Understand the results](../results.md)
