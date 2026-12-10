## Why this matters

A single national length can be the wrong rule even within geographic numbering. The cited Taiwan table distinguishes the selected Taipei area-2 and Taoyuan area-3 categories. A fixed-length form based on only one area risks rejecting another area or accepting a truncated value.

## What to do

Interpret the geographic prefix and then check the corresponding national significant length. Exclude +886 from that count and do not confuse it with domestic dialing notation. Preserve the notification date when upgrading metadata; these selected rows are not a complete, current inventory of all allocations or service categories.

## Read the example

`phone.tw-taipei-one-short` supplies `+88620000000` and expects false: the area-2 national portion has eight digits instead of the cited nine. The Taoyuan short case is tested separately against its eight-digit category. False means that this structural contract rejects the synthetic input, not that a subscriber or its ownership was checked.
