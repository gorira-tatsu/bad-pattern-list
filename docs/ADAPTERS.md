# Add an adapter

The CLI ships five native/project reference adapters and seventeen optional library adapters in one package. Production dependencies are empty. The development comparison graph is pinned by `npm-shrinkwrap.json`.

| ID | Package | Comparison contract |
| --- | --- | --- |
| native-json | Node.js | JSON string roundtrip and explicit nonempty policy |
| native-date | Node.js | Strict ISO dates; UTC arithmetic only |
| libphonenumber-js | libphonenumber-js | Full metadata, whole-field parsing, explicit country |
| awesome-phonenumber | awesome-phonenumber | Default parser, explicit region code |
| temporal | @js-temporal/polyfill | ISO dates and timezone-aware day arithmetic |
| luxon | luxon | ISO dates and timezone-aware day arithmetic |
| dayjs | dayjs | Strict custom-format UTC date validation and explicit-offset epoch conversion |
| date-fns | date-fns | parseISO date validation and explicit-offset epoch conversion |
| zod | zod | Preserve strings or apply an explicit nonempty policy |
| valibot | valibot | Preserve strings or apply an explicit nonempty policy |
| validator-email | validator | ASCII SMTP mailbox profile, explicit isEmail options |
| zod-email | zod | Unchanged practical email regex compared against the declared SMTP profile |
| valibot-email | valibot | Unchanged `email()` common-address pattern compared against the declared SMTP profile |
| yup-email | yup | Unchanged HTML form email pattern, strict input validation, optional empty string |
| native-json-number | Node.js | Parse a JSON integer to Number, then render the already-parsed integer exactly |
| lossless-json | lossless-json | Parse a bare JSON integer without a Number conversion |
| native-number | Node.js | Number addition and fixed-place rounding; other modes unsupported |
| decimal-js | decimal.js | Exact bounded decimal addition and explicit rounding modes |
| native-identifier | Project reference | Strict scoped LEI and Japanese corporate-number syntax/checksum |
| parse-lei | @credentum/parse-lei | Unchanged LEI validation; no Japanese corporate-number support |
| csv-parse | csv-parse | Parse comma-separated string tables with explicit CRLF settings |
| papaparse | papaparse | Same CSV contract; retain output differences including final empty rows |

Phone adapters share Google numbering data/lineage; they are not independent sources of truth. Temporal and Luxon use host timezone data. Names are deliberately tested as string-preservation policies: neither schema library claims to determine whether a person's name is authentic.

[Valibot `email()`](https://valibot.dev/api/email/) checks common email addresses. This adapter uses `pipe(string(), email())` without a length constraint or custom pattern. It does not use the separate `rfcEmail()` action.

[Yup `string().email()`](https://github.com/jquense/yup#stringemailmessage-string--function-schema) follows HTML form validation. The adapter calls `isValid(input, { strict: true })` to prevent casting. It retains Yup's optional empty-string behavior: an empty string passes `email()` unless `required()` is also specified. That differs from the declared nonempty SMTP mailbox contract and remains visible as a mismatch. Neither adapter checks DNS or delivery.

## Extend a supported domain

1. Check the library's license, API, maintenance, and supported Node.js versions.
2. Install an exact version as a dev dependency and commit the updated shrinkwrap. Do not add a production dependency.
3. Add an adapter entry in `src/adapters.ts`: ID, domain, package, explicit settings, lineage, and execute function.
4. Return a value or an unsupported reason. Thrown errors become execution errors; do not catch everything and call it a rejection.
5. Run cases through the CLI and add an integration test.
6. Review differences before updating `test/baseline.json`.

No runner changes are required for another adapter in an existing domain. Load its package inside the adapter operation with dynamic import. A missing optional package must leave the core usable. Arbitrary external plugins are not loaded.

## Add a domain or operation

Extend the discriminated schema in `src/schema.ts`, define the contract and expected-value type, add adapters and source-backed fixtures, then document the operation. Update the editor schema in `schema/case.schema.json` and the runtime validator together, then test their shared contract.

Implementations must not repair inputs to hide differences. The date adapters explicitly share a YYYY-MM-DD syntax gate because that is the declared operation; the name adapters explicitly preserve original strings. These wrapper policies are part of the comparison, not hidden library capabilities.

## Review baseline changes

The test baseline stores case hashes and observed outcomes, including accepted mismatches if any. Runtime durations and environment-specific metadata are excluded. A dependency update must not rewrite the baseline automatically.

Generate a report, inspect every difference and source, and only then edit the baseline in the same reviewed change. Execution errors must be fixed rather than accepted as a normal baseline.

## Package provenance

The report uses the installed package version, not merely the version listed in the reference lockfile. `lockVersion` and `lockMatches` show whether the tested version matches that reference. Built-ins use the Node.js version. Missing packages are marked unavailable. The report also records the compiled-code hash so a modified working tree is distinguishable from its last Git commit.

[Exact tested versions, package links, observed tags, and SHA-256](comparisons/provenance.md) identify the measured distribution artifacts. See [email evidence](evidence/email.md) for observed contract differences.

## Epoch conversion

The date adapters also implement `epoch-milliseconds`: native `Date.parse`, `Temporal.Instant.from(...).epochMilliseconds`, and Luxon `DateTime.fromISO(..., { setZone: true }).toMillis()`. Inputs require an explicit offset; invalid/nonfinite results are execution errors. The [epoch evidence](evidence/epoch.md) explains the 1901, 2038 and 2106 boundaries and why these library tests do not establish OS or database compatibility.

[Day.js and date-fns profiles](evidence/date-libraries.md) document strict parsing, year-zero behavior, and intentionally unsupported timezone arithmetic.
