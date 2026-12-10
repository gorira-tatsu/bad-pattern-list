# Offline corporate identifier checks

The 18 fixtures compare raw syntax and check digits for LEIs and Japanese corporate numbers. A successful result does not prove assignment, existence, ownership, active status, or a match to a supplied company name. Tests make no registry requests.

## Strict offline identifier profile

`validate-lei` uses the [ROC allocation shape](https://www.leiroc.org/lei.htm): 20 characters, reserved `00` at positions 5–6, and two final check digits. The project requires uppercase ASCII and rejects surrounding whitespace. Case conversion and trimming are separate input policies. Historical LEIs outside this selected reserved-position shape are not covered; this is not a universal validator for every assignment ever issued.

The [official reproduction of ISO/IEC 7064 MOD 97-10](https://www.consumerfinance.gov/rules-policy/regulations/1003/2026-01-07/c/) supplies the arithmetic procedure: letters become 10–35, append `00` to the 18-character body, take the remainder modulo 97, and subtract it from 98. That page applies the same algorithm to ULIs; ROC identifies its use for LEIs. The generated pair is in `02`–`98`. Testing only the full number's remainder can admit a different pair with the same remainder. For example, synthetic `99990000000000009399` has remainder 1, but its generated pair is `02`.

`validate-jp-corporate-number` requires 13 ASCII digits. The [NTA composition document](https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf) defines a leading check digit and a 12-digit base. Weights alternate 1 and 2 from the rightmost base digit. The check digit is 9 minus the weighted sum modulo 9. The [NTA worked example](https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf) independently gives `8700110005901` for base `700110005901`.

A base of twelve zeroes yields check digit `9` in this arithmetic-only contract. Accepting `9000000000000` does not claim that NTA assigned it. Allocation rules and entity types would require another operation and dataset.

## Compared implementations

- `native-identifier` implements the stated raw profile and recomputes each check pair. Intermediate arithmetic stays small; the identifier never passes through a floating-point number as a whole.
- [`@credentum/parse-lei`](https://www.npmjs.com/package/@credentum/parse-lei/v/0.0.1) uses its exported `isValidLEI()` unchanged. Version `0.0.1` uppercases and trims input, does not enforce the reserved `00`, and checks the full-code remainder. These settings remain visible as differences. It does not implement Japanese corporate numbers, so those results are `unsupported`.

Only `0.0.1` was published when the registry was checked on 2026-12-10. No historical version is invented. This small package is a comparison candidate, not an endorsement or a claim of broad adoption. It has no runtime dependencies. Its tarball SHA-256 is `363ddc5b2edf2c9f7aed95c5ae1204830c2371bd27bc3dc9dfd24b587c10a6c1`; the comparison provenance records the exact artifact and available Git metadata.

## Source snapshots and scope

The fixture uses GLEIF's own [public identifier record](https://api.gleif.org/api/v1/lei-records/506700GE1G29325QX363) only as a known identifier. Its current status is not an expectation. The [GLEIF data terms](https://www.gleif.org/en/meta/lei-data-terms-of-use) provide the data under CC0.

Each rule has project revision `1`, independent of the npm package version. The CFPB regulation URL names its 2026-01-07 version. The ROC page and NTA PDFs do not expose a reliable document edition in the inspected content, so the sources record their retrieval date and SHA-256 rather than inventing one. A content hash identifies retrieved bytes, not a legal effective date.

| Retrieved source | SHA-256 |
| --- | --- |
| ROC LEI page | `69afae127cc14ca9397913ee2c198c6c2c18c45c21b3d303692ae66d50406f2d` |
| MOD 97-10 procedure | `8c8f41e7935f7dd2229c48b91ffabf27fd56855cfca2afe8a0ff32b896a7f246` |
| NTA composition PDF | `f4f8a52e05ed4afb7f18bb0a301bf56918b9c3c6461cb3b95964718a833c1079` |
| NTA worked-example PDF | `f792b5ff121dd152204058dfa31d976326a33ac6219a5f3aa1bb483567e7a5a7` |
| GLEIF example response | `09167209eb4f9b913bf523dea38fce60a2fd192cd36d1a9caa3eb4864028563a` |

Retrieve dated registry records separately when assignment or status matters. Keep the retrieval timestamp, dataset edition, and jurisdiction with the result. Do not turn an offline checksum boolean into a registry-status claim.
