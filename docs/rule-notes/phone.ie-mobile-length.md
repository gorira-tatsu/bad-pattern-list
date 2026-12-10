## Why this matters

Length rules depend on the type of number, not just the country. The selected Irish 089 subscriber category has seven subscriber digits, while the cited plan describes mailbox numbers separately. Flattening both categories into one universal length risks rejecting a legitimate distinct service.

## What to do

Identify the intended category and test its complete number shape. Preserve the distinction between national prefix, mobile code, and subscriber component when reviewing a failure. Keep the source’s mailbox exception visible instead of “fixing” a library to enforce the subscriber rule on every Irish input. The tests here do not claim coverage of all Irish services.

## Read the example

`phone.ie-mobile-truncated` supplies `089011000` and expects false. After 089, only six subscriber digits remain rather than seven. The case checks a missing-digit boundary beside the documented drama-range normalization examples. False is a validation-policy result, not a subscriber lookup or a statement that anyone owns the input.
