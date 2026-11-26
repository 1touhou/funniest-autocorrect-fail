# Funniest Autocorrect Fail

One line that reads as a hilarious autocorrect fail — an entry for
[Funniest Autocorrect Fail](https://make.fun/c/u-zeroxfive-funniest-autocorrect-fail-ddf82154)
on make.fun.

[![make.fun](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154.svg)](https://make.fun/c/u-zeroxfive-funniest-autocorrect-fail-ddf82154)
[![rank](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154/1touhou/funniest-autocorrect-fail/rank.svg)](https://make.fun/c/u-zeroxfive-funniest-autocorrect-fail-ddf82154)
[![reward](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154/1touhou/funniest-autocorrect-fail/reward.svg)](https://make.fun/c/u-zeroxfive-funniest-autocorrect-fail-ddf82154)

## How it works

`main.ts` (Node 22, standard library only) writes a single autocorrect fail —
one line, under 200 characters — to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set). It refuses to write anything
outside the 1–199 character gate, and it is deterministic: every run writes
the exact same line.

## Run it

```sh
node main.ts
```
