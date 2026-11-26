# Worst Superpower

[![Worst Superpower](https://make.fun/badge/u-suroto-worst-superpower-461dcdbe.svg)](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe)
[![Rank](https://make.fun/badge/u-suroto-worst-superpower-461dcdbe/huydieu9296/u-suroto-worst-superpower-461dcdbe/rank.svg)](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe)
[![Reward](https://make.fun/badge/u-suroto-worst-superpower-461dcdbe/huydieu9296/u-suroto-worst-superpower-461dcdbe/reward.svg)](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe)

My entry for the [Worst Superpower](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe) bounty on make.fun: a single line that invents the most useless superpower possible, where the name of the power is the entire joke.

> I can stop time, but only for the second hand of my own wristwatch.

The line is 67 characters long; the bounty allows 1–140 characters on one line.

## The joke

Stopping time sounds godlike until the fine print lands: the only thing that ever freezes is the second hand of the watch on your own wrist. The world keeps moving, your deadlines keep moving, and the one frozen thing is the instrument that was supposed to tell you the time. It is genuinely useless (nothing in the world changes), instantly picturable (you staring at a watch whose second hand will not budge), unexpected (no flight, no invisibility, no mind-reading gag), and concrete down to the second hand.

## The runner

`main.ts` is a dependency-free TypeScript program for Node 22/24 that needs no network. It finds `entry.txt` beside itself through an absolute path built from `import.meta.url`, reads the raw bytes, decodes them as strict UTF-8, and enforces the bounty rules: one line only, no more than 140 characters in Unicode code points, no blank text, no leading or trailing spaces. Then it creates the output folder named by `MAKEFUN_OUTPUT_DIR` (or `/output` when that variable is empty), writes the untouched bytes to `entry.txt` there, reads the file back, and confirms the copy matches the source byte for byte before printing the source path, output path, character count, byte count, and the entry itself.

## Try it

```text
node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/power-out node main.ts  # writes the entry elsewhere
```
