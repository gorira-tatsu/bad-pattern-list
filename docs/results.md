# Understand the library results

The current published snapshot contains **232 cases and 754 comparisons**: 575 matches, 58 mismatches, 121 unsupported operations, and no execution errors. These counts describe this corpus, not overall library accuracy.

## What does not match?

The 30 email cases compare four libraries against one declared ASCII SMTP contract:

| Adapter | Match | Mismatch | Example difference |
| --- | ---: | ---: | --- |
| validator | 27 | 3 | Accepts tab or CRLF inside a quoted local-part |
| Zod | 19 | 11 | Rejects valid quoted local-parts; accepts a trailing domain-label hyphen |
| Valibot | 20 | 10 | Rejects valid quoted local-parts; accepts overlong local-parts |
| Yup | 18 | 12 | Accepts empty input and unquoted consecutive dots |

- [Quoted local-parts](rules/email.smtp-quoted-local.md): allowed escapes and rejected control characters.
- [Domain labels](rules/email.smtp-domain-label-syntax.md): interior hyphens versus edge hyphens.
- [Local-part length](rules/email.smtp-local-length.md): the 64/65-octet boundary.
- [Mailbox syntax](rules/email.ascii-mailbox-syntax.md): required mailbox input versus optional form fields.

Each rule page shows the measured input, expected value and actual result. Review your product's acceptance policy before deciding whether a difference is a bug. Yup's adapter deliberately uses `email()` without `required()`. Syntax alone does not establish delivery or ownership. [Email evidence and exact settings](evidence/email.md) explain the comparison.

Day.js also rejects the year `0000` under its strict parsing contract. The [Gregorian date rule](rules/date.full-date-gregorian.md) shows the input and expected result. date-fns matches that case.

## Exact values and imported tables

| Contract | Current package observations | Read the evidence |
| --- | --- | --- |
| JSON integers | lossless-json matches all 16. Native Number parsing differs on six; representable values above `2^53` are retained as positive controls. | [Integer precision](evidence/json.md) |
| Decimal arithmetic | decimal.js matches all 18. Native Number has nine differences and six unsupported rounding operations. | [Rounding modes](evidence/decimal.md) |
| Corporate identifiers | The reference matches 18. parse-lei has four LEI differences and eight unsupported Japanese-number operations. | [Checksums and scope](evidence/identifiers.md) |
| CSV tables | csv-parse matches 12. Papa Parse adds a trailing empty row in two final-CRLF fixtures. | [CSV parsing](evidence/csv.md) |

These are selected contracts. A checksum match does not establish registry status; decimal arithmetic does not establish tax correctness. For CSV, fields remain strings, including `001`, `NULL`, and an empty field. There is no implicit numeric or null conversion.

## What does “unsupported” mean?

The native Date, Day.js and date-fns adapters do not implement the non-UTC timezone arithmetic operations in this corpus. Those rows remain unsupported; they are neither matches nor incorrect arithmetic results. An optional package that is not installed is also reported as unsupported.

## Do older versions behave differently?

The [version matrix](comparisons/version-matrix.md) tests 33 selected adapter/version combinations. Luxon 2.5.2 rejects the year `0000` in this profile; 3.7.2 accepts it. The selected old and current Temporal/Luxon versions pass the added 1901, 2038 and 2106 epoch-boundary conversions. This does not test an operating system's native `time_t` ABI or a database column.

## Inspect or reproduce

The site tracks `main`; its newest cases and adapters can be ahead of the npm release. To reproduce this snapshot from a repository clone:

```sh
npm ci
npm run build
node dist/cli.js run --domain email --adapter validator-email,zod-email,valibot-email,yup-email
```

For an installed npm release, inspect the adapters available in that release with `npx bpl doctor`. Use `--strict` if every selected result must match; the documented mismatches will then produce a nonzero exit.

- [Full measured report](comparisons/latest.md), with a filter for large tables on this site.
- [Exact versions, tags and SHA-256](comparisons/provenance.md).
- [Raw JSON](comparisons/latest.json), intended for tools rather than routine reading.
- [Methodology](METHODOLOGY.md), explaining what the results establish.
