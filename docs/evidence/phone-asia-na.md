# Phone evidence: North America and East Asia

## Scope

These 15 cases cover selected rules for Canada (`CA`), the United States (`US`), China (`CN`), Hong Kong (`HK`), and Taiwan (`TW`). The codes select numbering contexts; they do not assert nationality or political status. Every expectation has a source and a named rule. This is not complete coverage of any numbering plan.

`validate` checks a complete conventional subscriber-number field, not short-code dialability or ownership. `e164` emits `+`, calling code, and national significant digits after allowed display punctuation is removed. This normalization policy does not establish whether a number is assigned or reachable.

The two Canadian normalization inputs use a documented fiction range. All other inputs deliberately violate a length or prefix rule. No subscriber data, calls, or lookups are involved. No fiction allocation was established for CN, HK, or TW, so this batch does not fabricate positive subscriber examples for them.

Sources were read on 2026-12-10. Dated numbering notifications are identified below. A dated rule does not provide a current allocation inventory.

## Cases and primary sources

| Case IDs | Rule, source, and expected behavior |
| --- | --- |
| `phone.ca-fiction-lower`, `phone.ca-fiction-upper` | [CNA, 555 Line Numbers Status](https://www.cnac.ca/other_codes/555/555_line_numbers.htm) reserves 555-0100 through 555-0199 for media. The cases normalize both inclusive endpoints in area code 613. [CNA FAQ, “What are CO Codes?”](https://www.cnac.ca/about/faq.htm) documents the format and uses 613. [NANPA, About the NANP](https://www.nanpa.com/about) identifies the shared calling code 1. |
| `phone.ca-invalid-exchange` | CNA's NXX-NXX-XXXX rule requires the first exchange digit to be 2-9. Reject exchange 155 even though the entire national field has ten digits. |
| `phone.us-invalid-area-leading-one`, `phone.us-invalid-exchange-leading-one`, `phone.us-national-one-short` | [NANPA, About the NANP, final paragraph](https://www.nanpa.com/about) supplies both digit-count and NXX constraints. Reject an area code starting with 1, an exchange starting with 1, and a nine-digit national field. |
| `phone.cn-191-one-short`, `phone.cn-191-one-long`, `phone.cn-167-one-long` | [ITU bulletin 1157, China +86, MIIT communication dated 6 September 2018](https://www.ituob.org/issues/1157-en/), rows 191 and 167, specifies eleven national significant digits. Reject 10 or 12 digits for these selected prefixes. |
| `phone.hk-fixed-one-short`, `phone.hk-fixed-one-long` | [OFCA plan, issue 1 December 2026](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf#page=16), page 16, row 2100-0000 to 2109-9999, gives eight digits. Reject 7 and 9 digits with that prefix. |
| `phone.hk-mass-calling-one-long` | The same OFCA plan, [FAQ (7), page 4](https://www.ofca.gov.hk/filemanager/ofca/en/content_311/no_plan.pdf#page=4), limits the 9003 mass-calling category to eight digits. Reject nine digits; do not generalize this limit to every 900 service. |
| `phone.tw-taipei-one-short`, `phone.tw-taipei-one-long`, `phone.tw-taoyuan-one-short` | [ITU bulletin 1261, +886 table, communication dated 10 January 2023](https://www.ituob.org/issues/1261-en/), geographic rows 2 and 3, specifies nine digits for Taipei and eight for Taoyuan. Reject the selected one-digit-short and one-digit-long strings. |

## Maintenance and limits

The OFCA PDF URL changes in place. The inspected copy says issue 1 December 2026 and last update 30 November 2026. Recheck its edition before updating expectations. “Spare” and “reserved” allocation blocks are not automatically fiction ranges.

CN and TW expectations deliberately retain their notification dates. They test the stated lengths of selected categories, not every prefix, current assignment, routing, number portability, emergency services, or international dialing prefixes. Positive acceptance cases for those regions need appropriate safe fixtures and further evidence.

The shared NANP calling code is not a US-only identifier. The two tested phone libraries also share Google's numbering-data lineage. Their agreement is an observation, not a substitute for the cited rules.
