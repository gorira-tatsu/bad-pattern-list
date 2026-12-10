## Why this matters

People can enter decimal digits using fullwidth characters, particularly through East Asian input methods. An ASCII-only gate can reject a value that a product intended to accept. Yet accepting those characters is an application choice; Unicode’s compatibility mapping does not require every phone parser to perform it.

## What to do

Decide whether your phone field accepts U+FF10–U+FF19 and test that decision explicitly. If supported, preserve the original entry when useful and apply the documented digit mapping during phone normalization. Do not extend this decision automatically to personal names or unrelated identifiers, where compatibility normalization may change meaningful text.

## Read the example

`phone.fullwidth` supplies `０２０ ７９４６ ００１８` with GB context and expects the ASCII representation `+442079460018`. This combines the declared fullwidth-input policy with UK trunk-prefix handling. The result measures that transformation only; it does not prove subscriber assignment, ownership, or reachability.
