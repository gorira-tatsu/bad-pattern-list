## Why this matters

Unix-epoch counting does not inherently stop in 2038. The failure occurs when a system stores epoch seconds in a signed 32-bit integer. JavaScript dates can represent these instants, but an application can still introduce wrapping through bitwise coercion, a database field, or a native interface. A 64-bit operating system alone does not establish that every interface uses a 64-bit time value.

## What to do

Keep units explicit and avoid coercing epoch seconds with `| 0`. Test the conversion boundary separately from storage and external services. This rule checks JavaScript conversion to finite millisecond counts; it does not exercise an OS clock or native `time_t` ABI. Use the [epoch evidence](../evidence/epoch.md) to understand those limits.

## Read the example

`date.epoch-2038-after` converts `"2038-01-19T03:14:08Z"` to `2147483648000` milliseconds. The corresponding seconds exceed the signed 32-bit maximum by one. A negative result indicates wrapping, not a valid interpretation of the supplied instant.
