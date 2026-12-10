## Why this matters

A phone number does not have one universally required visual layout. Spaces, parentheses, and hyphens make a display familiar to readers, but changing that punctuation does not itself establish a different subscriber number. Treating display output as the only stored identity makes harmless formatter updates harder to manage.

## What to do

Choose the display contract explicitly and test it independently from international representation and validation. Keep any normalized value separate from user-facing formatting. An exact-string failure here means the library no longer matches this project’s chosen display, not necessarily that the library violates a numbering standard. Review such changes before replacing snapshots.

## Read the example

`phone.us-national-format` formats `+12025550100` as `(202) 555-0100`. The parentheses, space, and hyphen are intentional expected output. `phone.uk-national-format` instead expects UK spacing. Both fixtures use reserved fiction numbers, so matching the layout supplies no evidence of ownership or successful delivery.
