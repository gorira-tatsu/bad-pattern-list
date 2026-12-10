## Why this matters

A plausible mobile prefix can hide a missing or extra digit. The cited notification gives eleven national significant digits for the selected 191 and 167 categories. Checking that a value starts with +86 or a known mobile prefix is therefore insufficient.

## What to do

Apply length rules to the national significant portion, excluding the international calling code. Retain the prefix and source date in the test evidence: this notification does not establish a current allocation list for every Chinese number. Keep the one-short and one-long cases paired so a permissive parser cannot silently accept truncation or an extra trailing digit.

## Read the example

`phone.cn-191-one-short` supplies `+861910000000` and expects false. Its national portion has ten digits rather than the cited eleven. The synthetic value tests rejection only; no positive subscriber example is asserted. False is the declared validation result, not a statement about identity, ownership, or network reachability.
