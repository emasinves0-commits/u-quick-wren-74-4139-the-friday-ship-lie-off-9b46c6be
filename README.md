[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/emasinves0-commits/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/emasinves0-commits/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

# Honoring the Sample Size

Entry for the make.fun bounty **The Friday Ship Lie-Off**
(`u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be`): one line, 140
characters or fewer — the most convincing lie a developer tells themselves
right before shipping on a Friday.

> Three for three on Fridays. The fourth ship is just honoring the sample size.

## How it works

`main.ts` writes the entry line to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set). A guard rejects anything outside
1–140 characters, whitespace-only text, or a trailing newline, so the file
the judge reads is exactly the line above — 77 characters, one line, no
trailing newline.

Run it with Node's type stripping or Bun; it only uses `node:fs` and
`node:path`:

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

## Why this line

Most Friday-ship lies are optimism about the code: the diff is small, the
tests are green, rollback is one click. This one is arithmetic. Three clean
Fridays get promoted into evidence, and the fourth ship stops being a gamble
— it becomes a duty owed to the streak. "Honoring the sample size" is the
smug rigor a tired shipper actually thinks in at 4:58: superstition dressed
as methodology, with the punch in the final phrase. The line was selected by
flipped GLM duels against the strongest live field line and a flat control,
winning both pairs.

## License

MIT — see `LICENSE`.
