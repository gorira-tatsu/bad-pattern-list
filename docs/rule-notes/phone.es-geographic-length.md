## Why this matters

Adding or removing a digit should not be hidden by recognizing a plausible area prefix. The selected Spanish geographic category has nine national digits and no national trunk prefix. Reusing another country’s leading-zero or length convention can therefore corrupt the check.

## What to do

Validate the declared geographic category with ES context and count its national digits. Pair the eight-digit and ten-digit fixtures to exercise both sides of the nine-digit boundary. Keep emergency short codes and other service categories outside this assertion; the rule is deliberately narrower than “all Spanish phone numbers have nine digits.”

## Read the example

`phone.es-geographic-one-short` supplies `91222222` and expects false because it has eight digits. The paired `9122222222` value is one digit too long. Both are synthetic rejection cases, not positive subscriber examples. Their false results describe the selected validation contract and say nothing about a person’s identity, ownership, or reachability.
