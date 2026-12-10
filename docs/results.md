# Understand the library results

The current published snapshot contains **156 cases and 542 comparisons**: 428 matches, 7 mismatches, 107 unsupported operations, and no execution errors. These counts describe this corpus, not overall library accuracy.

## What does not match?

Six current-version mismatches come from Zod's practical email pattern compared with this project's broader ASCII SMTP contract. They include valid special characters and quoted local parts, plus length limits the pattern does not enforce in the same way.

- [Mailbox syntax](rules/email.ascii-mailbox-syntax.md): examples such as `^_^@example.com` and a quoted local part.
- [Local-part length](rules/email.smtp-local-length.md): the 64/65-octet boundary.
- [DNS label length](rules/email.dns-label-length.md): the 63/64-octet boundary.
- [Mailbox length](rules/email.smtp-path-length.md): the selected SMTP path budget.

Each rule page shows the measured input, expected value and actual result. Review your product's acceptance policy before deciding whether a difference is a bug. Syntax alone does not establish delivery or ownership.

Day.js also rejects the year `0000` under its strict parsing contract. The [Gregorian date rule](rules/date.full-date-gregorian.md) shows the input and expected result. date-fns matches that case.

## What does “unsupported” mean?

The native Date, Day.js and date-fns adapters do not implement the non-UTC timezone arithmetic operations in this corpus. Those rows remain unsupported; they are neither matches nor incorrect arithmetic results. An optional package that is not installed is also reported as unsupported.

## Do older versions behave differently?

The [version matrix](comparisons/version-matrix.md) tests 20 selected adapter/version combinations. Luxon 2.5.2 rejects the year `0000` in this profile; 3.7.2 accepts it. The selected old and current Temporal/Luxon versions pass the added 1901, 2038 and 2106 epoch-boundary conversions. This does not test an operating system's native `time_t` ABI or a database column.

## Inspect or reproduce

```sh
npx bpl run --domain email --adapter validator-email,zod-email
```

Install the optional packages reported by `npx bpl doctor` first. Use `--strict` if every selected result must match; the documented mismatches will then produce a nonzero exit.

- [Full measured report](comparisons/latest.md), with a filter for large tables on this site.
- [Exact versions, tags and SHA-256](comparisons/provenance.md).
- [Raw JSON](comparisons/latest.json), intended for tools rather than routine reading.
- [Methodology](METHODOLOGY.md), explaining what the results establish.
