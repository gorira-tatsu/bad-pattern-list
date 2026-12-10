# Normalize UK phone representations

`phone.gb-e164-representation` · policy

Accept the declared field separators and produce +44 followed by national significant digits, excluding the national trunk prefix 0.

## Scope

- Countries/territories: GB.
- Operations: `e164`.
- Period or edition: Selected UK fixtures; E.164 February 2026 and cited Ofcom plan/drama ranges; 2017 notification is structural background.

The linter checks country and operation compatibility. The period is descriptive metadata for review; it is not an automatically evaluated legal applicability condition.

## Exceptions and limits

- Exact field acceptance is a project policy, not tel URI grammar.
- Formatting does not establish subscriber assignment, ownership, or reachability.

## Evidence

- [official: Telephone Service: United Kingdom +44, Communication of 10.I.2017](https://www.ituob.org/issues/1117-en/)
  Accessed 2026-12-10. Ofcom identifies UK country code 44 and ten-digit mobile national significant numbers.
- [official: Geographic area: London; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  Accessed 2026-12-10. 020 7946 0000-0999 is a reserved drama range.
- [policy: Application policy](https://github.com/gorira-tatsu/bad-pattern-list/blob/main/docs/evidence/phone.md#application-policy)
  Accessed 2026-12-10. Whole-field input, allowed formatting, and exact output are project choices.
- [official: B2.1-B2.2; Appendix A, London](https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17)
  Accessed 2026-12-10. UK numbers normally have ten digits excluding national prefix 0; 020 identifies London.
- [standard: ITU-T E.164 (02/2026), 7.3.2](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items)
  Accessed 2026-12-10. The national trunk prefix is excluded from the international number.
- [standard: 5.1.1 Separators; 3 Syntax](https://www.rfc-editor.org/rfc/rfc3966.html#section-5.1.1)
  Accessed 2026-12-10. In tel URIs, hyphens and parentheses are visual separators; spaces are forbidden.
- [official: Other telephone numbers: Mobile; Notes](https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama)
  Accessed 2026-12-10. 07700 900000-900999 is a reserved drama range.

## Executable cases

| Case | Countries | Operation |
| --- | --- | --- |
| [phone.uk-international](../../cases/phone.json) | GB | e164 |
| [phone.uk-national](../../cases/phone.json) | GB | e164 |
| [phone.uk-hyphens](../../cases/phone.json) | GB | e164 |
| [phone.uk-mobile](../../cases/phone.json) | GB | e164 |

Each case retains its exact input, expected output, provenance, and case-specific source explanation. A passing comparison establishes only the selected operation on that input.

[Rule catalog](index.md) · [All tests](../TESTS.md)
