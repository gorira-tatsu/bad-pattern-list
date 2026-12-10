# ASCII SMTP mailbox profile

`email.ascii-mailbox-syntax` · policy

Validate an ASCII mailbox with a DNS-name domain under the selected SMTP grammar. Accept permitted atom punctuation and quoted local-parts; reject empty dot atoms and invalid hostname edges.

## Scope

- Countries/territories: geographically general.
- Operations: `validate-email`.
- Period or edition: RFC 5321 (October 2008), RFC 5322 (October 2008), with this explicitly constrained application profile.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- SMTPUTF8, address literals, comments and display-name header syntax are outside this profile, not universally invalid.
- No DNS, delivery or provider alias equivalence is tested.
- Practical form validators may deliberately implement a narrower grammar.

## Evidence

- [standard: RFC 5321 section 4.1.2 Mailbox, Local-part, Dot-string, Quoted-string and Domain productions](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2)
  Accessed 2026-12-10. SMTP mailbox syntax permits dot-separated nonempty atoms or a quoted local-part. Hostname labels have constrained edge characters.
- [standard: RFC 5322 section 3.2.3 atext](https://www.rfc-editor.org/rfc/rfc5322.html#section-3.2.3)
  Accessed 2026-12-10. The atext production includes plus, caret and underscore, among other ASCII punctuation.
- [policy: ASCII SMTP mailbox profile](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/email.md)
  Accessed 2026-12-10. This profile checks an ASCII mailbox with a DNS-name domain. It excludes display names, comments, address literals and SMTPUTF8 without asserting that other email profiles are invalid.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [email.simple](../../cases/email.json) | general | validate-email |
| [email.plus-tag](../../cases/email.json) | general | validate-email |
| [email.special-atom](../../cases/email.json) | general | validate-email |
| [email.quoted-space](../../cases/email.json) | general | validate-email |
| [email.quoted-leading-dot](../../cases/email.json) | general | validate-email |
| [email.leading-dot](../../cases/email.json) | general | validate-email |
| [email.trailing-dot](../../cases/email.json) | general | validate-email |
| [email.consecutive-dots](../../cases/email.json) | general | validate-email |
| [email.empty-local](../../cases/email.json) | general | validate-email |
| [email.non-ascii-local](../../cases/email.json) | general | validate-email |
| [email.domain-leading-hyphen](../../cases/email.json) | general | validate-email |
| [email.domain-underscore](../../cases/email.json) | general | validate-email |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
