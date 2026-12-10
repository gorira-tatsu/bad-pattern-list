## Why this matters

A familiar-looking email pattern is not the complete SMTP grammar. Punctuation such as a caret can belong in an unquoted local-part, while quoting changes whether spaces or a leading dot are permitted. A signup validator may deliberately choose narrower rules, but comparing it against SMTP expectations without naming that choice obscures the actual difference.

## What to do

Choose and document the mailbox profile your product accepts. This one uses ASCII local-parts and DNS-name domains; it excludes display names, address literals, and SMTPUTF8. Do not rewrite or remove punctuation merely to make an address match a regex. Successful syntax validation does not establish DNS existence, ownership, or delivery. See the [email profile and adapter settings](../evidence/email.md).

## Read the example

`email.special-atom` supplies `"^_^@example.com"` and expects `true` under this profile. The caret and underscores are permitted atom characters. A practical form regex may reject the value; the report retains that policy difference instead of silently narrowing the fixture's expectation.
