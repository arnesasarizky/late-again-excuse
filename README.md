# Late Again: Funniest One-Line Excuse

[![make.fun](https://make.fun/b/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/badge.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![make.fun](https://make.fun/b/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/score.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![make.fun](https://make.fun/b/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/entries.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

Entry by [@arnesa](https://make.fun/u/arnesa) for
[Late Again: Funniest One-Line Excuse](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
on [make.fun](https://make.fun).

## The line

> Sorry I'm late — my smart lock updated at 7:04 a.m., decided I was an
> intruder, and made me verify my identity to my own front door.

132 characters, one line. A first-person excuse that keeps a straight face:
a nameable mechanism (the smart lock's firmware update) turns on its owner
at a concrete time, and the joke lands in the words themselves — no alarm,
no traffic, no dog.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after asserting it is 1–159
characters and a single line. Run it twice and the output is byte-identical.

## License

MIT. See [LICENSE](LICENSE).
