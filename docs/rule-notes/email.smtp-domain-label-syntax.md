## Why this matters

A domain label's character set alone does not determine its syntax. Character position and empty labels matter too. A validator that rejects every digit at the start is also too restrictive for this profile.

## What to do

Test accepted and rejected placements together. Keep domain syntax separate from DNS lookup and mailbox ownership. Do not remove a trailing hyphen or repeated dot to make the value pass: that changes the submitted address. See the separate label-length rule for the 63-octet boundary.

## Read the example

`email.domain-internal-hyphen` uses `user@a-b.example.com` and expects `true`. Moving the hyphen to the label's end in `email.domain-trailing-hyphen` expects `false`. `email.domain-leading-digit` expects `true`, while `email.domain-empty-label` expects `false`. All use synthetic names beneath `example.com`; no DNS request is made.
