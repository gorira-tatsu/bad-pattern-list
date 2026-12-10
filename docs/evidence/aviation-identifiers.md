# Aviation and legal-entity identifiers

Research checked on 2026-12-10. These are candidates and proposed contracts, **not implemented adapters or passing tests**. Company identifiers here mean LEIs and national corporate numbers, not airline designators or internal customer codes.

## Separate the operations

| Operation | What it can establish | What it cannot establish |
| --- | --- | --- |
| Syntax | Allowed characters and field length for a named scheme | Assignment, existence, or current status |
| Check digit | Agreement with the scheme's arithmetic | That an organization exists or the number belongs to a supplied name |
| Snapshot lookup | A record exists in a named dataset edition | That a stale record is current |
| Current registry lookup | The registry's response at a recorded time | All historical states, ownership, or a universal legal/compliance conclusion |

Store an identifier as a string with its scheme and jurisdiction. Include dataset edition, retrieval time, and status fields in lookup results. A single `companyCode: string` without a scheme cannot distinguish a Japanese corporate number from an LEI.

## Legal entities: the next practical addition

### LEI

[GLEIF's LEI overview](https://www.gleif.org/en/organizational-identity/lei-vlei/the-legal-entity-identifier-lei/) identifies ISO 17442 as the governing standard. The [GLEIF data-quality rules, version 3.4, glossary entry `ISO_17442_COMPLIANT`](https://www.gleif.org/lei-data/gleif-data-quality-management/data-quality-checks/2024-12-03_dqc_rulesetting_3.4_v1.2_final.pdf#page=204) describe the 20-character structure and final two check digits. The entity-specific portion has no embedded business meaning.

Proposed cases: 19/20/21 characters, invalid characters, changed check digits, a valid checksum without a registry record, and separate entity/registration statuses. Do not infer jurisdiction or legal status from the code's characters. Pin the standard and data-quality-rule edition before creating executable expectations.

Use the [official GLEIF API](https://documenter.getpostman.com/view/7679680/SVYrrxuU?version=latest) or a dated dataset for existence and reference information. [GLEIF's data terms](https://www.gleif.org/en/meta/lei-data-terms-of-use), section II, provide free access under CC0. A local checksum library and a registry API serve different purposes. Tests should keep offline arithmetic fixtures separate from recorded online responses.

### Japanese corporate number

The [NTA composition document](https://www.houjin-bangou.nta.go.jp/documents/houjinbangounokousei.pdf#page=2), “Check-digit calculation,” defines a 13-digit identifier with a leading check digit and a 12-digit base. For base digits counted from the right, weights alternate 1 and 2; the leading digit is 9 minus the weighted sum modulo 9. The [official calculation example](https://www.houjin-bangou.nta.go.jp/documents/checkdigit.pdf) provides an independent arithmetic oracle.

Proposed cases: the NTA example, one altered digit, 12 versus 13 digits, non-ASCII input policy, and string roundtrip without numeric conversion. A twelve-digit company registration number is not interchangeable with the thirteen-digit corporate number. The [NTA FAQ](https://www.houjin-bangou.nta.go.jp/shitsumon/shosai.html?selQaId=00007) states that an assigned corporate number cannot be changed.

For current records and changes, use the [NTA Web API](https://www.houjin-bangou.nta.go.jp/webapi/index.html), particularly “Available functions” and “API versions.” API version and application-ID requirements belong to the integration contract. An API wrapper is not an offline checksum validator. Corporate names and addresses can change while the identifier remains the same; preserve retrieval time and history rather than treating a cached name as immutable.

## Aviation: scheme and snapshot matter

| Topic | Proposed checks | Primary evidence and limit |
| --- | --- | --- |
| IATA location codes | Distinguish an airport, metropolitan area, and intermodal location; avoid treating every code as one airport | [IATA Airport & Location Identifier Database](https://www.iata.org/en/publications/manuals/airline-airport-location-coding-databases/airport-location-identifier-database/) describes those location categories. |
| Airline designators | Do not use an IATA code alone as a universal unique company key | [IATA's official code search](https://www.iata.org/codes/) explicitly documents controlled duplicates for non-overlapping services. |
| ICAO codes | Keep four-letter location indicators separate from three-letter operating-agency designators and telephony designators | [ICAO Designators and Indicators](https://www.icao.int/operational-safety/Designators-and-indicators), “Location Indicators” and “Three-Letter and Telephony Designators.” Doc 7910 is a periodically published reference; Doc 8585 covers a different code system. |
| Seat maps | Test compartment-specific row/column patterns, facilities, seat characteristics, and availability independently | [Travelport Seat Maps](https://support.travelport.com/WebHelp/uAPI/Content/Seat%20Maps/Seat_Map_v35_later.htm), Rows/Facility/Characteristic examples, defines a provider API. [Qatar's NDC 21.3 implementation guide](https://dmassets.qatarairways.com/adobe/assets/urn%3Aaaid%3Aaem%3A48a55245-5f42-4033-a0c8-185459c9e01d/original/as/AmadeusAlteaNDC_SeatAvailability%2021.3_Implementation_Guide_MAR25.pdf#page=39), CabinCompartment, describes compartment-specific patterns. Neither is a universal seat-map validator. |
| Passenger names | Preserve a supplied given name ending in `MR`; keep title fields separate | The [reported booking failure](https://travel.stackexchange.com/questions/149323/my-name-causes-an-issue-with-any-booking-names-end-with-mr-and-mrs) is a discovery example, not a normative airline rule. A future test should assert an explicit preservation or provider serialization contract, not strip suffixes globally. |

IATA offers both limited public search and [reference-data products](https://www.iata.org/en/services/codes/). ICAO links purchased documents and data-download arrangements. Do not infer permission to republish an official database from a third-party package's code license. Evaluate the source dataset's terms separately. The package candidates below are not substitutes for current official assignments or operational aviation data.

## JavaScript and TypeScript candidates

Registry versions and repository status were checked on 2026-12-10. The downloaded npm tarballs were SHA-256 hashed and matched their registry SHA-512 integrity values. **No candidate code was installed or executed, and no behavioral compatibility is claimed.** Hashing verifies which bytes were inspected, not their correctness or safety.

| Candidate | Exact version / publication date | Role and follow-up status |
| --- | --- | --- |
| [@credentum/parse-lei](https://www.npmjs.com/package/@credentum/parse-lei/v/0.0.1) | 0.0.1 / 2026-02-01 | Declares pure LEI parsing/check-digit functions, TypeScript declarations, and MIT license. The inspected registry metadata contains no repository URL. Review implementation and authoritative fixtures before adoption; not evidence of registry existence. |
| [houjinbangou-api](https://www.npmjs.com/package/houjinbangou-api/v/0.0.4) | 0.0.4 / 2021-08-24 | TypeScript NTA API wrapper, MIT. [Repository](https://github.com/totechite/houjinbangou-api-wrapper) is not archived; last observed push 2023-11-10. Compare supported endpoints against current NTA API version 4 before considering it. Not a checksum comparison implementation. |
| [@nwpr/airport-codes](https://www.npmjs.com/package/@nwpr/airport-codes/v/3.0.3) | 3.0.3 / 2024-01-25 | Typed OpenFlights-derived data. [Repository](https://github.com/nwpr/airport-codes) last observed push 2024-01-25 and not archived. Registry declares ISC; separately examine upstream data terms. README describes data updates during installation, so pin both package bytes and the resulting dataset. |
| [icao](https://www.npmjs.com/package/icao/v/4.0.0) | 4.0.0 / 2026-12-03 | Code-to-coordinate object with declarations. [Repository](https://github.com/kenany/icao) not archived, last observed push 2026-12-10. Registry license is `SEE LICENSE IN LICENSE.txt`; upstream describes a public-domain belief. Verify dataset provenance and update coverage, not just recent publishing. |

### Exact artifact fingerprints

- **@credentum/parse-lei 0.0.1**: [tarball](https://registry.npmjs.org/@credentum/parse-lei/-/parse-lei-0.0.1.tgz). SHA-256 `363ddc5b2edf2c9f7aed95c5ae1204830c2371bd27bc3dc9dfd24b587c10a6c1`. Registry `gitHead` is `3a6ee0afdcf9339d47955b03278da4635f9ded7a`; no repository/tag could be independently verified from the inspected metadata.
- **houjinbangou-api 0.0.4**: [tarball](https://registry.npmjs.org/houjinbangou-api/-/houjinbangou-api-0.0.4.tgz). SHA-256 `2d97f44e69fabad856a609ed1ad7ebfffcb66e7bfe919287ffe7e758f492cd81`. Registry `gitHead` is `f76503379828a8b6cf90c10d91e8b9be48661b3f`. Neither exact tag `0.0.4` nor `v0.0.4` was returned by the remote tag query; a tag is not inferred.
- **@nwpr/airport-codes 3.0.3**: [tarball](https://registry.npmjs.org/@nwpr/airport-codes/-/airport-codes-3.0.3.tgz). SHA-256 `7264c840da2849fa19bb86a89f29fee3071e5b910b62b9c83eaeba5df6378ed9`. Registry `gitHead` is `edb3a272fdb7fd6f2d35ce42afc4ac3d8f78ab43`. Neither exact tag `3.0.3` nor `v3.0.3` was returned by the remote tag query.
- **icao 4.0.0**: [tarball](https://registry.npmjs.org/icao/-/icao-4.0.0.tgz). SHA-256 `22a6e93b31e70e51d099d238b7025fc8867910cda4b222ab9455b9ccf31e3237`. Observed [tag 4.0.0](https://github.com/kenany/icao/tree/4.0.0) has remote object `6070022e0e0d9e62db44ca03aacca1e70f5b80e5`. Registry `gitHead` is absent, so the tag is not proof of a reproducible build of that tarball.

## Suggested order

1. Implement offline Japanese corporate-number and LEI shape/checksum contracts with official positive examples and deliberate single-field mutations.
2. Add recorded registry lookup/status contracts as separate operations, with dated fixtures and no live-network requirement in the default suite.
3. Add airport/airline dataset freshness and missing/multiple-assignment tests after establishing a permitted, versioned dataset.
4. Add seat-map and passenger-name serialization tests only for explicitly named provider schemas and versions.

This keeps entity identity, data freshness, and provider-specific formatting visible instead of hiding them behind one boolean validator.
