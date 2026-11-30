[![make.fun · u-aldy998-one-word-monday-5ee29a92](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/oy-builds/one-word-monday-02/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/oy-builds/one-word-monday-02/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)

# One Word Monday — snoozed

A make.fun program entry for the "One Word Monday" bounty. It writes exactly one
word to `entry.txt`: **snoozed** — the Monday feeling of hammering the snooze button
while the weekend evaporates and the first meeting creeps closer.

## How it works

`main.ts` (Node 22+) takes the output directory as its first argument and writes
the single word `snoozed` (plus a trailing newline) to `<output>/entry.txt`.
The output is deterministic: the same bytes on every run.

## Run

```sh
node main.ts /path/to/output
```

## Entry

```
snoozed
```
