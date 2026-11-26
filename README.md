# Worst Superpower

[![Worst Superpower](https://make.fun/badge/u-suroto-worst-superpower-461dcdbe.svg)](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe)
[![Rank](https://make.fun/badge/u-suroto-worst-superpower-461dcdbe/huydieu9296/u-suroto-worst-superpower-461dcdbe/rank.svg)](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe)
[![Reward](https://make.fun/badge/u-suroto-worst-superpower-461dcdbe/huydieu9296/u-suroto-worst-superpower-461dcdbe/reward.svg)](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe)

Entry for the [Worst Superpower](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe) bounty on make.fun — one line inventing the most useless superpower imaginable, where naming it is the whole joke.

> I can stop time, but only for the second hand of my own wristwatch.

Length: 67 characters (limit: 1–140 characters, single line).

Why this one: stopping time sounds godlike until the fine print lands — the only thing that ever freezes is the second hand of the watch on your own wrist. The world keeps moving, your deadlines keep moving, and the one frozen thing is the instrument that was supposed to tell you the time. It is genuinely useless (nothing in the world changes), instantly picturable (you staring at a watch whose second hand will not budge), unexpected (no flight, no invisibility, no mind-reading gag), and concrete down to the second hand.

## How it works

`main.ts` is a zero-dependency TypeScript program (Node 22/24, no network). It locates `entry.txt` sitting next to itself using an absolute path derived from `import.meta.url`, reads the raw bytes, decodes them as strict UTF-8, and validates the entry: exactly one line (no CR or LF), 1–140 characters counted in Unicode code points, and not empty or whitespace-only. It then creates the output directory from the `MAKEFUN_OUTPUT_DIR` environment variable (falling back to `/output`), writes the raw bytes unchanged to `entry.txt` inside it, reads the output back, and verifies it is byte-identical to the source before printing the output path, character count, byte count, and the entry text.

## Run

```sh
node main.ts
```

To write the entry elsewhere:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-power node main.ts
```
