# DNS label octet boundary in a mailbox domain

`email.dns-label-length` · standard

Each DNS label in the selected mailbox domain is limited to 63 octets. Test 63 and 64 ASCII octets without querying DNS.

## Scope

- Countries/territories: geographically general.
- Operations: `validate-email`.
- Period or edition: RFC 1035 sections 2.3.4 and 3.1, November 1987.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- This is the per-label bound, not the full DNS wire-name length.
- Hostname syntax is a separate constraint; internationalized labels are outside this batch.

## Evidence

- [standard: RFC 1035 sections 2.3.4 and 3.1 DNS labels](https://www.rfc-editor.org/rfc/rfc1035.html#section-2.3.4)
  Accessed 2026-12-10. An individual DNS label has at most 63 octets. These fixtures use ASCII labels beneath the reserved example.com domain.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [email.domain-label-63](../../cases/email.json) | general | validate-email |
| [email.domain-label-64](../../cases/email.json) | general | validate-email |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
