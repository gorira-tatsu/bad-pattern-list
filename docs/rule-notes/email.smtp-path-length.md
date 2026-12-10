## Why this matters

Passing the local-part and individual domain-label checks does not guarantee that the complete mailbox fits the SMTP path representation. The selected non-source-routed path surrounds the mailbox with angle brackets. Those two punctuation bytes consume part of the 256-octet path allowance, leaving 254 octets for the mailbox text.

## What to do

Apply the total length check as well as the component checks. Count the representation actually sent over the interface, including its required punctuation. Keep this derivation tied to the selected path form rather than presenting 254 as a universal limit for every email-related field. These ASCII fixtures do not exercise source routes or delivery. See the [SMTP path evidence](../evidence/email.md).

## Read the example

`email.mailbox-255` uses `"a".repeat(64) + "@" + "b".repeat(63) + "." + "c".repeat(63) + "." + "d".repeat(50) + ".example.com"` and expects `false`. Each selected component fits its own bound, but the 255-byte mailbox plus angle brackets requires 257 bytes.
