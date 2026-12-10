## Why this matters

Finding a recognizable number somewhere inside text is different from validating a phone field. A permissive extraction API may successfully read a number from a sentence while a signup form should reject that entire value. Choosing the wrong API can accept surrounding instructions or accidental pasted text.

## What to do

Use a whole-field parsing or validation mode when the field is supposed to contain one complete number. Handle optionality at the form boundary: this operation intentionally rejects empty input, but that does not require every application to make phone numbers mandatory. Keep extraction as a separate feature with a separate contract.

## Read the example

`phone.prose-extraction` supplies `Call +44 20 7946 0018 now` and expects false. The embedded number is recognizable; the failure is the surrounding prose under this policy. `phone.empty` also expects false. These booleans express field acceptance, not whether a person exists or controls a telephone.
