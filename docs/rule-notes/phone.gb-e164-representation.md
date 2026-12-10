## Why this matters

A national phone number cannot be converted internationally by simply attaching a country code. In the selected UK examples, the initial 0 is a national trunk prefix. Keeping it after +44 changes the representation. Conversely, removing arbitrary zeroes throughout the input damages the subscriber digits.

## What to do

Parse national input with an explicit GB context. Keep the value as a string, accept only the field punctuation your application promises, and ask the library for international formatting. Treat formatting and validation as separate operations. The input policy here allows spaces and hyphens; that does not make the same string a valid tel URI.

## Read the example

`phone.uk-national` supplies `020 7946 0018` and expects `+442079460018`. The trunk zero disappears, while every significant digit remains. This is an Ofcom drama-range example: producing the expected string demonstrates normalization, not that a subscriber owns the number or that a call will connect.
