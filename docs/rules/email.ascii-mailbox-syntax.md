# ASCII SMTP mailbox profile

`email.ascii-mailbox-syntax` · policy

## Why this matters

A familiar-looking email pattern is not the complete SMTP grammar. Punctuation such as a caret can belong in an unquoted local-part, while quoting changes whether spaces or a leading dot are permitted. A signup validator may deliberately choose narrower rules, but comparing it against SMTP expectations without naming that choice obscures the actual difference.

## What to do

Choose and document the mailbox profile your product accepts. This one uses ASCII local-parts and DNS-name domains; it excludes display names, address literals, and SMTPUTF8. Do not rewrite or remove punctuation merely to make an address match a regex. Successful syntax validation does not establish DNS existence, ownership, or delivery. See the [email profile and adapter settings](../evidence/email.md).

## Read the example

`email.special-atom` supplies `"^_^@example.com"` and expects `true` under this profile. The caret and underscores are permitted atom characters. A practical form regex may reject the value; the report retains that policy difference instead of silently narrowing the fixture's expectation.

## Contract

Validate an ASCII mailbox with a DNS-name domain under the selected SMTP grammar. Accept permitted atom punctuation and quoted local-parts; reject empty dot atoms and invalid hostname edges.

## Scope and limits

- Countries/territories: general.
- Operations: `validate-email`.
- Rule revision: 1
- Period or edition: RFC 5321 (October 2008), RFC 5322 (October 2008), with this explicitly constrained application profile.

- SMTPUTF8, address literals, comments and display-name header syntax are outside this profile, not universally invalid.
- No DNS, delivery or provider alias equivalence is tested.
- Practical form validators may deliberately implement a narrower grammar.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [email.empty-input](../../cases/email-syntax-boundaries.json) | `""` | `{"kind":"equals","value":false}` |
| [email.simple](../../cases/email.json) | `"user@example.com"` | `{"kind":"equals","value":true}` |
| [email.plus-tag](../../cases/email.json) | `"user+tag@example.com"` | `{"kind":"equals","value":true}` |
| [email.special-atom](../../cases/email.json) | `"^_^@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-space](../../cases/email.json) | `"\"a b\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-leading-dot](../../cases/email.json) | `"\".user\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.leading-dot](../../cases/email.json) | `".user@example.com"` | `{"kind":"equals","value":false}` |
| [email.trailing-dot](../../cases/email.json) | `"user.@example.com"` | `{"kind":"equals","value":false}` |
| [email.consecutive-dots](../../cases/email.json) | `"a..b@example.com"` | `{"kind":"equals","value":false}` |
| [email.empty-local](../../cases/email.json) | `"@example.com"` | `{"kind":"equals","value":false}` |
| [email.non-ascii-local](../../cases/email.json) | `"é@example.com"` | `{"kind":"equals","value":false}` |
| [email.domain-leading-hyphen](../../cases/email.json) | `"user@-a.example.com"` | `{"kind":"equals","value":false}` |
| [email.domain-underscore](../../cases/email.json) | `"user@a_b.example.com"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 52 comparisons: 12 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| email.empty-input | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.special-atom | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.special-atom | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-space | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-space | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-space | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-leading-dot | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-leading-dot | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-leading-dot | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.leading-dot | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.trailing-dot | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.consecutive-dots | yup-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

Inputs this contract rejects:

- [email.empty-input](../../cases/email-syntax-boundaries.json): `""` → `false`
- [email.leading-dot](../../cases/email.json): `".user@example.com"` → `false`
- [email.trailing-dot](../../cases/email.json): `"user.@example.com"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2)
  Accessed 2026-12-10. SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard: RFC 5322 section 3.2.3 atext](https://www.rfc-editor.org/rfc/rfc5322.html#section-3.2.3)
  Accessed 2026-12-10. The atext production includes plus, caret and underscore, among other ASCII punctuation.
- [policy: ASCII SMTP mailbox profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/email.md)
  Accessed 2026-12-10. This profile checks an ASCII mailbox with a DNS-name domain. It excludes display names, comments, address literals and SMTPUTF8 without asserting that other email profiles are invalid.

[All rules](index.md) · [Understand the results](../results.md)
