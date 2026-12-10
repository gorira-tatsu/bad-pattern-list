## Why this matters

A mailbox domain has boundaries inside it: each dot-separated DNS label has its own length limit. Checking only the total domain or address length can accept one oversized label. A hostname-looking string also does not prove that the name exists in DNS, so syntax and length tests should not be confused with a network lookup.

## What to do

Check each label's applicable octet length and its permitted syntax. Treat the full DNS wire-name bound as a separate constraint. The fixtures use ASCII labels beneath the reserved `example.com` domain; internationalized labels need a separately specified representation before counting bytes. No DNS requests are required to run this test. See the [DNS label evidence](../evidence/email.md).

## Read the example

`email.domain-label-64` constructs `"user@" + "a".repeat(64) + ".example.com"` and expects `false`. The neighboring 63-letter label expects `true`. The overall address is short enough that a total-length-only validator would miss the failing per-label boundary.
