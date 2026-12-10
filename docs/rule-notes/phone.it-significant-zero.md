## Why this matters

Zero is not always a removable national prefix. In the selected Italian geographic representation it remains part of the number after +39. A generic “strip leading zero, prepend country code” helper produces the wrong result, even if it works for the UK or Germany.

## What to do

Store phone values as strings and delegate country-specific representation to the phone library. Keep normalization separate from acceptance checks: a parser may produce an international-looking string for an input that is too short to be a valid subscriber number. This deliberately short fixture tests that distinction without inventing a real subscriber.

## Read the example

`phone.it-leading-zero-representation` takes `02000` with IT context and expects `+3902000`. The 0 after +39 must survive. The separate `phone.it-too-short` validation case uses the same input and expects false. Together they show why a nonempty formatter result is not a sufficient validation condition.
