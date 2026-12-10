# Case catalog

Collection backlog, not implemented coverage. New domains are welcome when an assumption can be explained and tested. Every case needs context and evidence.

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
