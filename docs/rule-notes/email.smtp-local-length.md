## Why this matters

A syntactically well-formed local-part can still exceed the selected SMTP length limit. Checking only the full address length misses that independent boundary. The limit is expressed in octets, not displayed characters or JavaScript UTF-16 code units, so a length check copied from an ASCII fixture is not automatically correct for internationalized email.

## What to do

Validate local-part syntax and the applicable byte limit as separate requirements. These cases deliberately use only ASCII so that the character count and octet count agree. Test the exact limit and one byte beyond it; do not truncate a local-part to fit, because that changes the mailbox. A different SMTPUTF8 contract needs its own evidence and fixtures. See the [email length evidence](../evidence/email.md).

## Read the example

`email.local-65` constructs its input as `"a".repeat(65) + "@example.com"` and expects `false`. The neighboring `email.local-64` uses 64 letters and expects `true`. Neither result makes a claim about whether the synthetic address can receive mail.
