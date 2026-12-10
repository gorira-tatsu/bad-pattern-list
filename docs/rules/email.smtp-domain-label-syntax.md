# SMTP domain label character placement

`email.smtp-domain-label-syntax` · standard

## Why this matters

A domain label's character set alone does not determine its syntax. Character position and empty labels matter too. A validator that rejects every digit at the start is also too restrictive for this profile.

## What to do

Test accepted and rejected placements together. Keep domain syntax separate from DNS lookup and mailbox ownership. Do not remove a trailing hyphen or repeated dot to make the value pass: that changes the submitted address. See the separate label-length rule for the 63-octet boundary.

## Read the example

`email.domain-internal-hyphen` uses `user@a-b.example.com` and expects `true`. Moving the hyphen to the label's end in `email.domain-trailing-hyphen` expects `false`. `email.domain-leading-digit` expects `true`, while `email.domain-empty-label` expects `false`. All use synthetic names beneath `example.com`; no DNS request is made.

## Contract

Within the selected ASCII SMTP mailbox profile, accept internal hyphens and leading digits in domain labels. Reject trailing hyphens and empty labels.

## Scope and limits

- Countries/territories: general.
- Operations: `validate-email`.
- Rule revision: 1
- Period or edition: RFC 5321 section 4.1.2, October 2008; selected ASCII SMTP mailbox profile.

- This checks SMTP DNS-name syntax without DNS queries.
- Address literals, internationalized labels and delivery are outside this profile.
- Label length is covered by email.dns-label-length.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [email.domain-internal-hyphen](../../cases/email-syntax-boundaries.json) | `"user@a-b.example.com"` | `{"kind":"equals","value":true}` |
| [email.domain-trailing-hyphen](../../cases/email-syntax-boundaries.json) | `"user@ab-.example.com"` | `{"kind":"equals","value":false}` |
| [email.domain-leading-digit](../../cases/email-syntax-boundaries.json) | `"user@1a.example.com"` | `{"kind":"equals","value":true}` |
| [email.domain-empty-label](../../cases/email-syntax-boundaries.json) | `"user@a..example.com"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 16 comparisons: 1 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| email.domain-trailing-hyphen | zod-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

Inputs this contract rejects:

- [email.domain-trailing-hyphen](../../cases/email-syntax-boundaries.json): `"user@ab-.example.com"` → `false`
- [email.domain-empty-label](../../cases/email-syntax-boundaries.json): `"user@a..example.com"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: RFC 5321 section 4.1.2 Domain, sub-domain, Let-dig and Ldh-str](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2)
  Accessed 2026-12-10. Every label is nonempty and starts and ends with a letter or digit. A hyphen is permitted inside a label.

[All rules](index.md) · [Understand the results](../results.md)
