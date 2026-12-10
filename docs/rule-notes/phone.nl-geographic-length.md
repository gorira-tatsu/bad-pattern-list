## Why this matters

A length check needs to specify which representation it counts. The selected Dutch geographic rule counts ten digits in national form, including the initial 0 and area prefix. Mixing that count with international notation can produce an off-by-one rejection or accept an incomplete number.

## What to do

Interpret the input as national geographic format under NL context before applying this boundary. Do not carry the ten-digit condition over to every Dutch service, such as separately described machine-to-machine categories. Keep both short and long examples so the check cannot accidentally become a minimum-only or maximum-only rule.

## Read the example

`phone.nl-geographic-one-short` supplies `020222222` and expects false: it has nine national-format digits. Its paired `02022222222` input has eleven and also fails. These synthetic cases test the selected Amsterdam category’s shape. False means contract rejection; the tests perform no allocation search, ownership verification, or call to establish reachability.
