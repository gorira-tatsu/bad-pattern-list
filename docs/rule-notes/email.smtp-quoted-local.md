## Why this matters

Splitting an email address at every `@` loses the structure of a quoted local-part. Removing backslashes can also change that structure. The corpus distinguishes permitted quoted characters from controls that quoting cannot make valid.

## What to do

Choose an email parser that supports your declared input profile. Keep the submitted value when reporting an error. Do not strip controls or quotes to turn a failed validation into success. These checks cover SMTP mailbox syntax, not message-header folding. A match does not prove that the mailbox exists.

## Read the example

`email.quoted-at-sign` contains `"a@b"@example.com` and expects `true`. The first `@` is inside the quoted local-part. `email.quoted-escaped-tab` expects `false`: its backslash is followed by an actual tab, not the letter `t`. JSON displays that tab as `\t`. The source link identifies the character ranges used for the expectation.
