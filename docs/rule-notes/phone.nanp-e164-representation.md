## Why this matters

The +1 calling code does not mean that a number belongs to the United States. Canada also participates in the North American Numbering Plan. Hard-coding US as the country for every +1 value can therefore attach incorrect country metadata even when the formatted number looks right.

## What to do

Preserve the supplied country context for national input and let the numbering library interpret the shared calling code. Separate accepted entry punctuation from the stored international representation. Do not use a normalization result to infer nationality, a unique owner, or reachability. Keep Canadian and US examples in the test collection so a change cannot silently narrow coverage.

## Read the example

`phone.ca-fiction-lower` takes `(613) 555-0100` with CA context and expects `+16135550100`. Parentheses, spaces, and the hyphen disappear; the ten national digits follow +1. The Canadian fixture uses the lower endpoint of a documented fiction range, so no subscriber claim follows from this output.
