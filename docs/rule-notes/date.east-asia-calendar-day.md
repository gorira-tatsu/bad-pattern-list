## Why this matters

A location that does not change clocks in a modern fixture may still have historical daylight-saving transitions. Applying a present-day fixed offset to an old record can shift the represented instant. The Shanghai, Hong Kong, and Taipei cases deliberately combine historical transition dates with modern ordinary-day examples so that one cannot stand in for the other.

## What to do

Interpret a local datetime using both its timezone ID and its date. Retain versioned timezone evidence for historical expectations instead of applying today's rule backward. These tests measure noon-to-noon calendar arithmetic and do not test how a parser resolves repeated or missing local times. Historical notices support the identified historical interval, not current law. See the [East Asian source map](../evidence/date-regions.md).

## Read the example

`date.cn-historical-spring` starts at `"1987-04-11T12:00:00"` in `Asia/Shanghai` and expects `23` elapsed hours after one local calendar day. The cited 1987 transition advances the offset by one hour. Using a permanently fixed UTC+08:00 offset would incorrectly yield 24.
