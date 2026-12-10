# Email syntax and boundary evidence

The 18 cases in `cases/email.json` compare a declared **ASCII SMTP mailbox** profile. They do not test DNS, mailbox ownership, deliverability, provider aliases, or every email-header representation. All domains are `example.com` or its synthetic subdomains, reserved by [RFC 2606 section 3](https://www.rfc-editor.org/rfc/rfc2606.html#section-3). No messages or network probes are sent.

The operation is `validate-email`, distinct from phone `validate`, so operation-scope lint rejects accidental cross-domain rule links.

## ASCII SMTP mailbox profile

The selected field contains a local-part and a DNS-name domain. It permits the dot-string and quoted-string forms in [RFC 5321 section 4.1.2](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2). Atom punctuation follows [RFC 5322 section 3.2.3](https://www.rfc-editor.org/rfc/rfc5322.html#section-3.2.3). Unquoted dots separate nonempty atoms; quoted spaces or a quoted leading dot are different syntax.

This profile excludes display names, comments, address literals, and SMTPUTF8. Those exclusions are application scope, not claims that all such email forms are invalid. Non-ASCII mailboxes need a separately negotiated SMTPUTF8 profile and separate cases. Single-label syntax, provider-specific alias normalization, case equivalence, and DNS existence are not covered by this batch.

The byte boundaries are:

- Local-part: 64 octets, from [RFC 5321 section 4.5.3.1.1](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.1).
- Non-source-routed mailbox text: 254 octets, leaving two angle brackets inside the 256-octet path bound in [sections 4.1.2 and 4.5.3.1.3](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.5.3.1.3).
- One DNS label: 63 octets, from [RFC 1035 sections 2.3.4 and 3.1](https://www.rfc-editor.org/rfc/rfc1035.html#section-2.3.4). This is not the full DNS wire-name bound.

These length fixtures use ASCII, so byte count equals character count. JavaScript string length is not a general substitute for UTF-8 octet length. Sources were checked on 2026-12-10; each case cites its exact section.

## Adapter settings and measured differences

[validator.js](https://github.com/validatorjs/validator.js) uses `isEmail` with `allow_display_name: false`, `allow_utf8_local_part: false`, `require_tld: false`, `allow_ip_domain: false`, and `ignore_max_length: false`. There is no DNS check or custom pre-validation regex.

[Zod](https://zod.dev/api#emails) uses `z.string().email()` unchanged, the common API available in both Zod 3 and 4. Its documentation describes a practical pattern for common email addresses, rather than complete SMTP grammar. The comparison deliberately shows how that default differs from the selected contract. It is not a claim that Zod promises full SMTP conformance.

Measured on 2026-12-10 with validator **13.15.35** and Zod **4.6.7**:

| Adapter | Matches / cases | Mismatches | Execution errors |
| --- | ---: | ---: | ---: |
| `validator-email` | 18 / 18 | 0 | 0 |
| `zod-email` | 12 / 18 | 6 | 0 |

Zod's default rejects `^_^@example.com` and both quoted-local cases. It accepts the local-part-65, domain-label-64, and mailbox-255 fixtures. The source-derived expectations are unchanged; no wrapper gates were added to conceal these differences. These observations describe this profile and corpus, not global email accuracy or a product recommendation.

`isemail` was considered but not added. Its [upstream repository](https://github.com/skeggse/isemail) is archived as of October 2, 2024. That status is a maintenance fact, not evidence that every result from the library is wrong. Reusing the existing Zod dependency adds another independently implemented comparison without another runtime dependency. Validator and its TypeScript declarations are development-only dependencies.

## Run and inspect

```sh
node dist/cli.js run --domain email --format markdown
node dist/cli.js run --domain email --adapter validator-email --strict
node dist/cli.js run --domain email --adapter zod-email --strict
```

The last command exits 1 for the six observed contract mismatches. Strict lint still passes because the cases have reviewed expectations, sources, and rule links. Lint quality and implementation conformity are separate checks.

The generated [test inventory](../TESTS.md) lists all inputs and exact expectations; the [comparison report](../comparisons/latest.md) records versions and outputs. Keep historical reports instead of changing expectations to make a newer library appear to pass.
