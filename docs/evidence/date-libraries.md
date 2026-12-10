# Day.js and date-fns comparison profiles

These adapters compare documented parsing APIs, not an emulation built from the project's native-date adapter. The package's production dependencies remain empty. Day.js and date-fns are optional comparison packages and pinned development dependencies.

## Day.js

The `dayjs` adapter loads the UTC and CustomParseFormat plugins included in the Day.js package. A full date must first have the declared `YYYY-MM-DD` shape. Validation then calls `dayjs.utc(input, 'YYYY-MM-DD', true).isValid()`.

Strict mode matters: [Day.js validation documentation](https://day.js.org/docs/en/parse/is-valid) explicitly distinguishes strict calendar validation from permissive parsing, which can normalize an overflowing day into a later month. [Custom format parsing](https://day.js.org/docs/en/parse/string-format) documents the strict flag and plugin requirement. [UTC mode](https://day.js.org/docs/en/plugin/utc) avoids interpreting the validation sample in the host's local timezone. These are adapter settings, not the library's default behavior.

An explicit-offset instant uses `dayjs.utc(input).valueOf()`. The [millisecond timestamp API](https://day.js.org/docs/en/display/unix-timestamp-milliseconds) returns milliseconds from the Unix epoch. The shared operation rejects an input without an explicit offset before calling the library.

The measured current version rejects `0000-02-29` in strict custom-format parsing, while the corpus expects astronomical year zero to be valid. This mismatch is preserved rather than repaired with another parser. It does not imply that ordinary contemporary dates fail, nor that every Day.js parsing mode has the same behavior.

## date-fns

The `date-fns` adapter applies the same declared `YYYY-MM-DD` syntax gate, then uses `isValid(parseISO(input))`. This gate excludes formats outside this operation even when `parseISO` accepts them. Calendar validity is decided by the library, not a second call to the native-date adapter.

For an explicit-offset instant, the adapter uses `getTime(parseISO(input))`. See the official [parseISO reference](https://date-fns.org/docs/parseISO), [isValid reference](https://date-fns.org/docs/isValid), and [getTime reference](https://date-fns.org/docs/getTime). The [3.6.0 parser source](https://github.com/date-fns/date-fns/blob/v3.6.0/src/parseISO/index.ts) documents complete and partial ISO support and the Invalid Date result for values it cannot parse.

Both libraries ultimately use JavaScript Date values for epoch representation. Agreement is therefore not independent evidence about a native OS `time_t` ABI or a database's timestamp storage. The [epoch evidence](epoch.md) explains that boundary.

## Deliberate scope

These two adapters currently implement `validate-date` and `epoch-milliseconds`. Calendar-day and elapsed-day timezone arithmetic are explicitly **unsupported by these adapters**. This does not claim that the libraries cannot implement such operations. A future adapter extension must document timezone configuration, DST disambiguation, and any additional package before counting those cases as tested.

Selected exact releases are Day.js **1.11.23 / 1.11.13** and date-fns **4.4.0 / 3.6.0**. Versions were checked against npm on 2026-12-10. The [version matrix](../comparisons/version-matrix.md) records executed versions and tarball hashes; it is the source of truth for which captured snapshot includes these adapters. Adding a matrix configuration entry alone is not evidence that a published snapshot has been refreshed.
