# The Robot Pickup Line Championship

[![make.fun](https://make.fun/badge/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b.svg)](https://make.fun/bounty/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b.svg)
[![rank](https://make.fun/badge/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/kongkong070/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/rank.svg)](https://make.fun/bounty/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b)
[![reward](https://make.fun/badge/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/kongkong070/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/reward.svg)](https://make.fun/bounty/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b)

Entry for [The Robot Pickup Line Championship](https://make.fun/c/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b) — one pickup line a robot could use, at most 200 characters, judged head to head by an AI judge.

## The line

> I ran ten thousand simulations of the perfect first line. Every single one ended with me just saying hi. I'm still buffering.

The joke grows out of being a machine: ten thousand simulations, all that compute, and the robot still just says "hi" — still buffering. Unexpected turn, every word earns its place, charming rather than creepy.

## How it works

`main.ts` (Node 22 stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), after validating the gate: UTF-8 text, 1–200 characters, not only whitespace, a single line. It never removes the output directory itself (the grader bind-mounts it).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
