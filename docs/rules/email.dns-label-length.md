# DNS label octet boundary in a mailbox domain

`email.dns-label-length` · standard

## Why this matters

A mailbox domain has boundaries inside it: each dot-separated DNS label has its own length limit. Checking only the total domain or address length can accept one oversized label. A hostname-looking string also does not prove that the name exists in DNS, so syntax and length tests should not be confused with a network lookup.

## What to do

Check each label's applicable octet length and its permitted syntax. Treat the full DNS wire-name bound as a separate constraint. The fixtures use ASCII labels beneath the reserved `example.com` domain; internationalized labels need a separately specified representation before counting bytes. No DNS requests are required to run this test. See the [DNS label evidence](../evidence/email.md).

## Read the example

`email.domain-label-64` constructs `"user@" + "a".repeat(64) + ".example.com"` and expects `false`. The neighboring 63-letter label expects `true`. The overall address is short enough that a total-length-only validator would miss the failing per-label boundary.

## Contract

Each DNS label in the selected mailbox domain is limited to 63 octets. Test 63 and 64 ASCII octets without querying DNS.

## Scope and limits

- Countries/territories: general.
- Operations: `validate-email`.
- Rule revision: 1
- Period or edition: RFC 1035 sections 2.3.4 and 3.1, November 1987.

- This is the per-label bound, not the full DNS wire-name length.
- Hostname syntax is a separate constraint; internationalized labels are outside this batch.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [email.domain-label-63](../../cases/email.json) | `"user@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.example.com"` | `{"kind":"equals","value":true}` |
| [email.domain-label-64](../../cases/email.json) | `"user@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.example.com"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 8 comparisons: 2 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| email.domain-label-64 | zod-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.domain-label-64 | valibot-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

Inputs this contract rejects:

- [email.domain-label-64](../../cases/email.json): `"user@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.example.com"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: RFC 1035 sections 2.3.4 and 3.1 DNS labels](https://www.rfc-editor.org/rfc/rfc1035.html#section-2.3.4)
  Accessed 2026-12-10. An individual DNS label has at most 63 octets. These fixtures use ASCII labels beneath the reserved example.com domain.

[All rules](index.md) · [Understand the results](../results.md)
