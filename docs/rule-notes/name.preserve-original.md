## Why this matters

A name field can lose information before validation even begins. Splitting on spaces assumes a fixed number of name parts; trimming, removing punctuation, or normalizing Unicode changes the submitted string. Treating the literal text `Null` as a missing value can erase a person's input entirely. This rule isolates preservation from any separate business policy about acceptable input.

## What to do

Keep the original string when collecting or transferring it. If search or display needs a normalized copy, make that transformation explicit and retain the original. Do not use this preservation check to claim that a value is a real person's name. The stress fixtures include control characters to detect data loss, not to recommend accepting them in every form. See the [name guidance](../evidence/name.md).

## Read the example

`name.literal-null-title` passes the string `"Null"` to `preserve` and expects the identical string `"Null"`. Returning JSON `null`, an empty string, or a missing property fails this contract. The fixture tests representation, not identity.
