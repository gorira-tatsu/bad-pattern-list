## Why this matters

An initial zero can be a dialing prefix rather than part of the significant number. But “remove the zero from European numbers” is also wrong: Italy provides a counterexample. The conversion must depend on the selected numbering plan, not a continent-wide string replacement.

## What to do

Use the declared country context and a country-aware formatter. These cases cover particular German, French, and Irish national inputs. Keep the Italian significant-zero case alongside them as a regression guard. Do not remove digits before the library sees the input, and do not equate a parseable normalized string with a valid or assigned subscriber number.

## Read the example

`phone.de-drama-first` converts `030 23125 000` under DE context to `+493023125000`. Only the national trunk 0 and accepted separators are removed. The trailing zeroes are significant and must remain. The source establishes this Berlin drama-range endpoint, not the validity of every number sharing its prefix.
