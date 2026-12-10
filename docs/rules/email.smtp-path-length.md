# SMTP path octet boundary

`email.smtp-path-length` · standard

A non-source-routed mailbox inside angle brackets must fit the 256-octet SMTP path limit, leaving at most 254 octets for the mailbox text.

## Scope

- Countries/territories: geographically general.
- Operations: `validate-email`.
- Period or edition: RFC 5321 sections 4.1.2 and 4.5.3.1.3, October 2008.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- The derivation applies to this path representation; source routes consume additional space.
- Delivery remains untested.

## Evidence

- [standard: RFC 5321 sections 4.1.2 Path and 4.5.3.1.3 Path limit](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.3)
  Accessed 2026-12-10. A path is at most 256 octets including punctuation. The selected non-source-routed mailbox leaves 254 octets after its enclosing angle brackets.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [email.mailbox-254](../../cases/email.json) | general | validate-email |
| [email.mailbox-255](../../cases/email.json) | general | validate-email |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
