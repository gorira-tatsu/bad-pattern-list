## Why this matters

UTC provides a useful control case for calendar arithmetic. If a UTC noon-to-noon interval changes length at a year boundary, the problem is not a daylight-saving transition. However, passing this simple case does not establish that the same implementation handles local timezones correctly. JavaScript's time model also omits leap seconds, which is part of what the expectation means.

## What to do

Use a UTC case alongside local transition cases to distinguish calendar rollover errors from timezone errors. Keep the timezone explicit instead of relying on the process's default. Do not extend this expectation to every civil-time day or to a time scale that accounts for leap seconds. The [date evidence](../evidence/date.md) describes the selected ECMAScript model.

## Read the example

`date.utc-day` starts at `"2024-12-31T12:00:00"` in `UTC`. Moving to noon on January 1, 2025 expects `24` elapsed hours. The month and year change, but the UTC offset does not.
