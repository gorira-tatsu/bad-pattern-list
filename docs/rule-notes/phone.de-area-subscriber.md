## Why this matters

An area code can be recognizable without being a complete telephone number. A parser that identifies Berlin from 030 has only determined a geographic prefix. Treating that partial recognition as field validation lets users submit an input with no subscriber component.

## What to do

Validate the entire subscriber-number field after supplying DE context. Do not replace the missing-component check with one fixed length for all German geographic numbers: this fixture establishes only that the area code alone is insufficient. Keep parsing metadata separate from the final boolean your form uses to accept or reject input.

## Read the example

`phone.de-area-only` supplies `030` and expects false. The 0 is the national prefix and 30 identifies the selected Berlin area; no subscriber digits follow. False expresses this complete-field validation requirement, not a failed call or ownership lookup. The separate Berlin drama-range formatting cases contain subscriber digits and exercise a different operation.
