## Why this matters

A numbering plan can contain exceptions to an ordinary maximum. Rejecting every Italian geographic value above eleven digits would ignore the cited one-extra-digit private-switchboard exception. At the other end, being parseable is not enough to satisfy a geographic minimum.

## What to do

Test a boundary that actually exceeds the stated exception, and retain the exception in the rule’s explanation. Keep formatting separate: the initial geographic zero remains significant, even when the overall input is too short. Use the dated Milan minimum only for the selected fixture rather than treating it as a live inventory of every Italian allocation.

## Read the example

`phone.it-beyond-switchboard-limit` supplies `0212345678901` and expects false. Its thirteen national digits exceed both the ordinary limit and the cited one-digit extension. `phone.it-too-short` also rejects `02000`, although another case can format it. False here means structural rejection, not verification of ownership, assignment, or delivery.
