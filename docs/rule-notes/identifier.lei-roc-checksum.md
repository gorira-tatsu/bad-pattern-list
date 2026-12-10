## Why this matters

A checksum catches some transcription errors. It cannot establish that an entity exists or that an LEI is active. A parser can also accept a different input policy from the application, such as lowercase letters or padding.

## What to do

Store the raw identifier as a string with its scheme. Choose normalization separately from validation. This contract uses the ROC `00` reserved-position allocation shape, not every historical LEI. Consult a dated GLEIF record for assignment and status. The native reference computes the expected two digits rather than relying only on the full-code remainder.

## Read the example

`identifier.lei-check-99` supplies `99990000000000009399` and expects `false`. Its computed check pair is `02`; replacing it with `99` adds 97 and leaves the full-code remainder unchanged. `identifier.lei-synthetic-checksum` expects `true` for a synthetic arithmetic fixture without claiming a registered entity. `identifier.lei-lowercase` illustrates the strict raw-input policy, not a claim that normalization is always wrong.
