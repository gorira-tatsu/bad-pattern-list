# Case catalog

Collection map. Names, phones, dates, and the ASCII email profile have executable cases; the remaining areas are a backlog. New domains are welcome when an assumption can be explained and tested. Every case needs context and evidence.

| Domain | Assumptions to challenge | Checks to design |
| --- | --- | --- |
| Names | Everyone has a family name; names fit ASCII; spelling identifies a person | Preserve input; support mononyms; format explicitly supplied components |
| Phone numbers | Numbers are integers, identify one person, or always support SMS | Parse, format, classify, preserve extensions; separate syntax from ownership |
| Dates and time zones | Every day is 24 hours; local times are unique; UTC alone preserves future intent | Gaps, overlaps, calendar versus elapsed arithmetic, timezone changes |
| Calendars and recurrence | Holidays never move; every month has the same day; schedules are fixed durations | Leap days, month ends, custom holidays, local-time recurrence |
| Addresses and postal codes | Every address has a street, house number, and postcode | Optional components, multiple matches, original-input preservation |
| Email | Plus tags are universal; lowercase and dot removal always preserve identity | Syntax policies, internationalization, provider-specific transformations |
| Money and tax | Floating point is exact; all currencies have two decimals | Decimal precision, allocation, currency scales, explicit rounding boundaries |
| Numbers and identifiers | JSON preserves all integers; leading zeroes are irrelevant | Large integers, overflow, serialization, string identifiers |
| Unicode and text | String length equals visible characters; normalization is always harmless | Graphemes, combining marks, bidirectional text, normalization and byte limits |
| Localization | Case conversion and sorting are universal | Locale-sensitive casing, collation, number and date formatting |
| JSON and CSV | Missing equals null; CSV is just comma splitting | Duplicate keys, null/missing/empty, quoting, embedded lines, dangerous spreadsheet cells |
| URLs, domains, and IPs | Splitting on punctuation is enough | Encoding, internationalized domains, IPv6, relative URLs, parser disagreements |
| Files and paths | Paths are portable; names are case-sensitive everywhere | Reserved names, separators, Unicode, case sensitivity, traversal boundaries |
| Units and measurements | A number carries its unit; conversions are always exact | Unit mismatches, offsets, precision, coordinate conventions |
| State and concurrency | Requests run once and in order; retries are harmless | Duplicate events, idempotency, reordering, races, timeouts and partial failure |
| Identity and geography | Country lists never change; email/name uniquely identifies a person | Versioned identifiers, territories, shared contact details, policy-specific uniqueness |

The first milestone covers names, phones, and dates/time zones together. Other rows are a collection backlog, not a promise that one universal validator can handle them.

For social or policy-dependent assumptions, test a declared policy or preservation property. Record unresolved expectations rather than guessing a universal answer.

## Reference map for the backlog

The links below are research starting points, checked on 2026-12-10. They do not imply implemented coverage or establish every policy in the catalog. An executable case must cite the specific clause or data version that supports its expectation.

| Area | Primary reference | What it can establish |
| --- | --- | --- |
| Names | [W3C personal names](https://www.w3.org/International/questions/qa-personal-names) | Design guidance about name structure; not a universal validity grammar |
| Phones | [Implemented phone evidence](evidence/phone.md) | E.164 constraints, reserved ranges, and explicit parsing/display policies |
| Dates | [RFC 3339 §§5.6–5.7 and Appendix C](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.7) | Gregorian date fields and leap-year rules |
| Recurrence | [RFC 5545 §3.3.10](https://www.rfc-editor.org/rfc/rfc5545.html#section-3.3.10) | iCalendar recurrence semantics; company holidays need separate data |
| Addresses | [UPU Addressing Solutions](https://www.upu.int/en/Postal-Solutions/Programmes-Services/Addressing-Solutions) | Starting point for postal addressing research; a country-specific rule is required before adding an expectation |
| Email | [RFC 5321 §4.1.2](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2), [RFC 6531 §3.3](https://www.rfc-editor.org/rfc/rfc6531.html#section-3.3) | Mailbox syntax and internationalized SMTP extensions; not mailbox ownership |
| Money | [SIX ISO 4217 lists](https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html) | Currency codes, historical changes, and minor-unit data; not jurisdiction-specific tax rounding |
| Numbers and JSON | [RFC 8259 §6](https://www.rfc-editor.org/rfc/rfc8259.html#section-6) | Number syntax and interoperable integer range |
| Unicode | [UAX #29](https://www.unicode.org/reports/tr29/), [UAX #15](https://www.unicode.org/reports/tr15/) | Grapheme boundaries and normalization; preserving or normalizing input is a separate policy |
| Localization | [UTS #35, Numbers](https://unicode.org/reports/tr35/tr35-numbers.html) | Locale-specific number and currency formatting |
| CSV | [RFC 4180 §2](https://www.rfc-editor.org/rfc/rfc4180.html#section-2) | A documented CSV format; this RFC is Informational and does not cover every CSV dialect |
| URLs and hosts | [WHATWG URL §§3–4](https://url.spec.whatwg.org/) | Host and URL parsing, serialization, and comparison rules |
| Files and paths | [Node.js Path, Windows vs. POSIX](https://nodejs.org/api/path.html#windows-vs-posix) | Official API behavior; filesystem restrictions still need platform-specific evidence |
| Units | [BIPM SI Brochure](https://www.bipm.org/en/publications/si-brochure) | Unit definitions and conventions; select the relevant section before creating a conversion case |
| Retries | [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) | HTTP method idempotency; not a guarantee of exactly-once execution or event ordering |
| Country identifiers | [ISO 3166 Maintenance Agency](https://www.iso.org/iso-3166-country-codes.html) | Country and subdivision codes and maintenance; not a person's identity |

Keep citations versioned where a standard or dataset changes. Read the rule's scope before generalizing it to another operation.

## Country-specific research queue

[Geographic coverage and evidence](evidence/geography.md) tracks country-specific address forms, holidays, era boundaries, and invoice rounding. These need dedicated operations before they can become executable comparisons. Falsehoods articles identify assumptions to investigate; primary rules or declared product policies establish expected results. Historical examples must retain their dates.

## Research taxonomy

These categories organize discoveries. They are not promises of a universal validator for each subject. Promote a discovery only after defining a bounded operation, authoritative evidence or declared policy, and an observable expected result.

| Category | Practical contracts to investigate | Status |
| --- | --- | --- |
| Meta | Rule identity, source editions, scope, result provenance | Registry and lint implemented |
| Arts | Preserve titles and creator names; distinguish catalog IDs from display labels | Backlog |
| Business | LEI and corporate-number syntax/check digits; registry status; invoice rounding | [Entity research](evidence/aviation-identifiers.md), tax evidence collected |
| Cryptocurrency | Network-specific address formats and checksum variants; amounts in base units | Backlog; no financial correctness claim |
| Dates and Time | Calendar validity, day arithmetic, historical timezone rules | Implemented selected cases |
| Education | Preserve institution and qualification identifiers, distinguish dates from academic years | Backlog |
| Emails | SMTP syntax versus form policy, octet limits, quoted local-parts | Implemented ASCII profile; SMTPUTF8 and delivery deferred |
| Geography | Jurisdiction codes, multiple zones, changing dataset editions | Country filtering implemented; broader data checks deferred |
| Human Identity | Mononyms, non-ASCII names, preservation; identity is not a unique name string | String-policy cases implemented |
| Internationalization | Code units versus bytes/graphemes, locale-sensitive formats | Selected Unicode boundaries; broader formatting deferred |
| Management | Business-day calendars, retries and state transitions | Backlog |
| Multimedia | Duration/timebase, orientation and metadata versus displayed content | Backlog |
| Networks | IPv4/IPv6 parsing, URL host literals, loopback identity | Deferred by request; no new network implementation |
| Phone Numbers | Country/category-specific shape, representation and limits | Implemented selected regional cases |
| Postal Addresses | Optional components, lookup labels, multiple areas per postcode | Primary-source research; no executable address adapter |
| Science | Units, precision, dimensional consistency and measurement uncertainty | Backlog |
| Society | Explicit jurisdictional policy and effective periods | Research only; no universal social rule assertions |
| Software Engineering | Input bounds, duplicate IDs, no-overwrite imports, error/timeout semantics | Runner tests implemented; stateful application scenarios deferred |
| Transportation | Airport/airline identifiers, dataset freshness, provider seat schemas, passenger-name preservation | [Aviation research](evidence/aviation-identifiers.md); no operational validator |
| Typography | Combining sequences, normalization, code-point versus displayed glyph count | Selected preservation cases; rendering deferred |
| Video Games | Frame/timebase arithmetic, locale text, identifiers and save formats | Backlog |
| Web | URLs, host parsing, serialization, CSV exports and encoding | Reference map only; no new adapter |

The next executable contracts should stay small:

| Contract | Candidate implementations, not yet benchmarked | Cases to establish first |
| --- | --- | --- |
| Exact JSON numbers | Native JSON and [lossless-json](https://github.com/josdejong/lossless-json) | Integers immediately around `2^53`, fractional text, exponent roundtrips; [RFC 8259 §6](https://www.rfc-editor.org/rfc/rfc8259.html#section-6) explains the interoperable integer range |
| Decimal arithmetic | [decimal.js](https://github.com/MikeMcl/decimal.js) and native numeric arithmetic | String inputs `0.1 + 0.2`, positive and negative rounding ties under an explicitly selected precision and rounding mode; currency and tax rules need separate evidence |
| Corporate identifier checksums | Candidates in the [entity research](evidence/aviation-identifiers.md) | Official LEI/Japanese corporate-number examples, one altered digit, length boundaries; do not equate a valid checksum with an active entity |

These are research candidates, not installed adapters or published compatibility results. Pin versions and record artifact hashes when executing them. Existence checks, airline assignments, postal deliverability, and registry status need dated datasets or recorded API responses, not regex alone.

For the network example, `::1` is the [IPv6 loopback address, RFC 4291 section 2.5.3](https://www.rfc-editor.org/rfc/rfc4291.html#section-2.5.3). The brackets in `http://[::1]/` delimit an IP literal in the [URI host syntax, RFC 3986 section 3.2.2](https://www.rfc-editor.org/rfc/rfc3986.html#section-3.2.2). Brackets alone do not mean localhost. This explanation is recorded without adding a network test domain.
