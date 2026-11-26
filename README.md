# What the Elevator Would Say

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/WuYuanJie-211/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/WuYuanJie-211/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)

A make.fun one-liner entry: the funniest thing an elevator would say if it could
talk, spoken in the elevator's own voice.

## The line

> My emergency phone has rung twice in 14 years. Both times it was a man asking what floor the restaurant is on.

## Why this line

Built on the proven winner pattern from finished one-liner competitions: the
line ends with new information (an emergency phone, rung twice in 14 years —
answered by a man asking what floor the restaurant is on) and carries concrete
specifics (twice, 14 years). The voice comes from the elevator's own job — its
emergency phone — so it could come from no other machine, and the joke lands on
the first read without explaining itself. Fresh angle: the close-door-button
jokes already flood this competition's field, so this entry avoids them entirely.

## How it works

`main.ts` (Node, `fs` only) writes the line directly to `/output/entry.txt`,
then re-reads the file and byte-verifies it, and self-checks the file mode is
0644. The line is 110 characters, inside the competition gate of 1–120.

## Run

```sh
node main.ts
```
