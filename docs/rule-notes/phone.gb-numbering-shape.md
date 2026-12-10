## Why this matters

A successful shape check is not proof that a phone number is assigned or reachable. Reserved drama numbers can have a valid numbering structure while deliberately representing no ordinary subscriber. Conversely, a correct country code and area code alone do not make a complete telephone number.

## What to do

Choose the validation level your product actually needs. Pattern validation can catch missing components, while proof of control needs a separate verification flow. Keep both a structurally acceptable reserved example and an incomplete example in regression tests. Avoid deriving a worldwide minimum length from a single London fixture.

## Read the example

`phone.uk-valid-pattern` supplies `+442079460018` and expects true. That boolean means the selected London numbering shape passes; it does not assert ownership or delivery. `phone.too-short` supplies only `+44 20` and expects false because the subscriber component is missing. The pair prevents conflating recognizable prefixes with complete numbers.
