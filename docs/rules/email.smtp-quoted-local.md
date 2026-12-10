# SMTP quoted local-parts and control characters

`email.smtp-quoted-local` · standard

## Why this matters

Splitting an email address at every `@` loses the structure of a quoted local-part. Removing backslashes can also change that structure. The corpus distinguishes permitted quoted characters from controls that quoting cannot make valid.

## What to do

Choose an email parser that supports your declared input profile. Keep the submitted value when reporting an error. Do not strip controls or quotes to turn a failed validation into success. These checks cover SMTP mailbox syntax, not message-header folding. A match does not prove that the mailbox exists.

## Read the example

`email.quoted-at-sign` contains `"a@b"@example.com` and expects `true`. The first `@` is inside the quoted local-part. `email.quoted-escaped-tab` expects `false`: its backslash is followed by an actual tab, not the letter `t`. JSON displays that tab as `\t`. The source link identifies the character ranges used for the expectation.

## Contract

Within the selected ASCII SMTP mailbox profile, accept the tested escaped printable characters and quoted at sign. Reject literal or escaped tab and CR/LF in a local-part.

## Scope and limits

- Countries/territories: general.
- Operations: `validate-email`.
- Rule revision: 1
- Period or edition: RFC 5321 section 4.1.2, October 2008; selected ASCII SMTP mailbox profile.

- This checks SMTP mailbox syntax, not folding or obsolete syntax in message headers.
- A syntax match does not establish mailbox existence or delivery.
- A form validator may deliberately choose a narrower policy.

The linter checks reference, country and operation compatibility. Periods and exceptions require human review.

## Cases

Inputs and expectations come directly from the shared fixtures. Open a case file for full values and context.

| Case | Input | Expected |
| --- | --- | --- |
| [email.quoted-escaped-quote](../../cases/email-syntax-boundaries.json) | `"\"a\\\"b\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-escaped-backslash](../../cases/email-syntax-boundaries.json) | `"\"a\\\\b\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-escaped-space](../../cases/email-syntax-boundaries.json) | `"\"a\\ b\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-at-sign](../../cases/email-syntax-boundaries.json) | `"\"a@b\"@example.com"` | `{"kind":"equals","value":true}` |
| [email.quoted-tab](../../cases/email-syntax-boundaries.json) | `"\"a\tb\"@example.com"` | `{"kind":"equals","value":false}` |
| [email.quoted-crlf](../../cases/email-syntax-boundaries.json) | `"\"a\r\nb\"@example.com"` | `{"kind":"equals","value":false}` |
| [email.quoted-escaped-tab](../../cases/email-syntax-boundaries.json) | `"\"a\\\tb\"@example.com"` | `{"kind":"equals","value":false}` |

## Observed failures

In the published 2026-12-10 snapshot, this rule has 28 comparisons: 15 mismatches and 0 unsupported results.

| Sample | Adapter | Expected | Observed |
| --- | --- | --- | --- |
| email.quoted-escaped-quote | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-quote | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-quote | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-backslash | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-backslash | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-backslash | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-space | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-space | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-escaped-space | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-at-sign | zod-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-at-sign | valibot-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-at-sign | yup-email | `{"kind":"equals","value":true}` | `{"kind":"value","value":false}` |
| email.quoted-tab | validator-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.quoted-crlf | validator-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |
| email.quoted-escaped-tab | validator-email | `{"kind":"equals","value":false}` | `{"kind":"value","value":true}` |

Inputs this contract rejects:

- [email.quoted-tab](../../cases/email-syntax-boundaries.json): `"\"a\tb\"@example.com"` → `false`
- [email.quoted-crlf](../../cases/email-syntax-boundaries.json): `"\"a\r\nb\"@example.com"` → `false`
- [email.quoted-escaped-tab](../../cases/email-syntax-boundaries.json): `"\"a\\\tb\"@example.com"` → `false`

[Full report with versions and settings](../comparisons/latest.md).

## Apply the guidance

Read the primary sources below and check the jurisdiction, period and operation against your use case. Keep product policy separate from standards requirements. A formatting or syntax check does not establish real-world identity, ownership or delivery.

## Sources

- [standard: RFC 5321 section 4.1.2 Quoted-string, QcontentSMTP, qtextSMTP and quoted-pairSMTP](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.1.2)
  Accessed 2026-12-10. Quoted local-parts permit printable ASCII and space; double quotes and backslashes need escaping. ASCII controls are excluded, including after a backslash.

[All rules](index.md) · [Understand the results](../results.md)
