## Why this matters

Converting decimal text to a binary Number can lose precision before any arithmetic occurs. The loss can remain visible after a later subtraction.

## What to do

Keep decimal input as strings until it reaches the chosen decimal implementation. Select enough precision for the bounded operation. This rule does not choose a currency scale or invoice policy.

## Read the example

`decimal.add-tenths` expects `0.1 + 0.2` to produce the string `0.3`. `decimal.add-integer-cancellation` expects `9007199254740993 + -9007199254740992` to produce `1`. Binary conversion can change the first operand before cancellation. The expected values are exact decimal sums, not outputs copied from the compared package.
