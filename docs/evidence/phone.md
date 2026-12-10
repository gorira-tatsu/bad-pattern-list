# Phone evidence

These 13 fixtures compare parsing and presentation under the application policy below. They do not measure ownership, assignment, delivery, or worldwide numbering coverage. All inputs are project-authored; usable-looking examples come from reserved fiction ranges.

## Application policy

- `validate` checks the complete field against a national numbering pattern. Reserved drama numbers may pass; surrounding prose and empty input fail. Optional fields belong to form policy outside this operation.
- `context.country` supplies the country for national input. It is an application parameter, not RFC 3966's `phone-context` URI parameter.
- Human-entry fields accept the spaces, hyphens and parentheses illustrated here. Fullwidth digits U+FF10–U+FF19 are optionally mapped to ASCII by this project's policy. This is not a universal phone-validity requirement.
- `e164` produces `+`, country code, and ASCII national significant digits without separators. `national` uses the exact display punctuation shown in each expectation. Exact national display is a project choice.

RFC 3966 defines **tel URIs**, not the grammar of these plain input fields. Its §5.1.1 permits specific visual separators but prohibits spaces in tel URIs. The cases containing spaces are not claims that those strings are valid URIs.

## Case evidence

| Case ID | Rule and section | Expected result and policy | Limitation |
| --- | --- | --- | --- |
| `phone.uk-international` | [ITU bulletin 1117, United Kingdom +44][uk]; [Ofcom, London][drama] | Preserve the canonical reserved fixture. | Identity representation only. |
| `phone.uk-national` | [E.164 §7.3.2][e164]; [Ofcom B2.1–B2.2][plan] | GB context removes trunk 0, adds +44; strip allowed spaces. | Country context is required. |
| `phone.uk-hyphens` | [RFC 3966 §5.1.1][rfc]; [E.164 §7.3.2][e164] | Accept hyphens by field policy, then UK normalization. | URI rule is background, not plain-field grammar. |
| `phone.uk-mobile` | [ITU bulletin, UK mobile overview][uk]; [Ofcom, Mobile][drama] | Convert reserved 07700 900123 to +447700900123. | No subscriber is asserted. |
| `phone.us-parentheses` | [NANPA, About the NANP][nanp]; [555 Line Numbers][fiction] | Accept punctuation by policy and prepend +1. | Not proof of dialability. |
| `phone.uk-national-format` | [Ofcom B2.1 and Appendix A][plan] | Display `020 7946 0018`. | Exact spaces are project policy. |
| `phone.us-national-format` | [NANPA, About the NANP][nanp] | Display `(202) 555-0100`. | Parentheses and hyphen are project policy. |
| `phone.uk-valid-pattern` | [Ofcom, London and Notes][drama] | Accept the reserved number's shape. | Passing does not mean allocated or reachable. |
| `phone.too-short` | [Ofcom B2.1 and Appendix A, London][plan] | Reject +44 followed only by area code 20. | No universal minimum length is inferred. |
| `phone.overlong-international` | [E.164 Annex A §A.3.1.1][e164] | Reject this 17-digit geographic international number. | Applies to this E.164 category. |
| `phone.empty` | Application policy | Reject an empty telephone value. | Optional form fields need separate rules. |
| `phone.fullwidth` | [Unicode, U+FF10–U+FF19][unicode] | Opt into compatibility digit mapping, then UK normalization. | Unicode does not mandate phone acceptance. |
| `phone.prose-extraction` | Application policy | Reject prose surrounding a recognizable number. | Extraction APIs may correctly behave differently. |

## Sources and maintenance

External sources were opened on 2026-12-10. E.164 is the February 2026 edition; the Ofcom plan includes changes effective April 2025. The 2017 ITU bulletin is used for the documented UK country code/mobile structure, not as a current allocation inventory. The ITU numbering-plan index returned no readable text to the research tool; it is not used as evidence. No subscriber lookup or call was performed.

The previous `phone.unknown-calling-code` case was replaced with `phone.overlong-international`: a claim about +999 needs a dated allocation source, whereas the replacement directly tests an identified standard limit. The other 12 expected values are unchanged. Source documents are linked, not redistributed; fixture explanations are original paraphrases.

[e164]: https://www.itu.int/rec/dologin_pub.asp?id=T-REC-E.164-202602-I!!PDF-E&lang=e&type=items
[plan]: https://www.ofcom.org.uk/siteassets/resources/documents/phones-telecoms-and-internet/information-for-industry/numbering/other/national-numbering-plan.pdf?v=401943#page=17
[uk]: https://www.ituob.org/issues/1117-en/
[drama]: https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama
[nanp]: https://nanpa.com/about
[fiction]: https://www.nanpa.com/numbering/555-line-numbers
[rfc]: https://www.rfc-editor.org/rfc/rfc3966.html#section-5.1.1
[unicode]: https://www.unicode.org/Public/18.0.0/charts/PDF/UFF00.pdf
