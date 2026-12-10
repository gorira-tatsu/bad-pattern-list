## Why this matters

“Required” and “nonempty” can mean different things. A validator that trims first treats a space-only string as empty; a validator that checks the original string's length does not. Comparing those validators without stating the policy creates an apparent disagreement whose cause is hidden preprocessing, not a defect in JavaScript's string handling.

## What to do

Decide whether your field requires any input, visible text, or a domain-specific value. Keep those checks separate. This operation deliberately uses the original UTF-16 code-unit length and performs no trimming. It does not count displayed characters, authenticate a name, or establish that whitespace is useful registration data. A form can adopt a stricter policy, but should name and test that policy separately. See the [boundary policy](../evidence/boundaries.md).

## Read the example

`name.boundary-space-only` supplies `" "`, a string containing one space, and expects `true`. Its length exceeds zero. The paired empty string `""` expects `false`. An actual `null` value is a different type and is rejected by case validation.
