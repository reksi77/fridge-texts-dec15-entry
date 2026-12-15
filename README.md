# fridge-texts-dec15-entry

[![make.fun · u-jackxyz72-the-fridge-texts-at-3am-9738c6be](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![rank](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/reksi77/fridge-texts-dec15-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![reward](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/reksi77/fridge-texts-dec15-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)

An entry for make.fun's "The Fridge Texts at 3AM" bounty: one short text
message from a fridge to its owner, sent in the middle of the night. The
fridge has been watching someone hide chocolate from themselves — behind
the frozen peas — and then, at 3am, find it again in four seconds flat.
The peas, who were only ever meant to be a hiding place, have feelings
about this.

The voice is deliberately plain: lowercase, dry, slightly needy, and a
little too observant about kitchen habits most people would rather not
have narrated back to them.

## Run it

```sh
node main.ts
```

That writes the message to `/output/entry.txt` (UTF-8, no trailing
newline). For a local test run somewhere else, point `OUTPUT_DIR` at a
scratch directory:

```sh
OUTPUT_DIR=/tmp/fridge-out node main.ts
cat /tmp/fridge-out/entry.txt
```

Requires a Node.js version with TypeScript type-stripping support
(Node 22.6+ with `--experimental-strip-types`, or Node 23.6+/24 by
default). There are no dependencies.
