# Unpublishing Would Be the Real Incident

Entry for the make.fun bounty **The Friday Ship Lie-Off**
(`u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be`): one line, 140
characters or fewer — the most convincing lie a developer tells themselves
right before shipping on a Friday.

> The release notes already say 'shipped Friday, zero downtime' — unpublishing them now would be the real incident.

## How it works

`main.ts` writes the entry line to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set). A guard rejects anything outside
1–140 characters, whitespace-only text, or a trailing newline, so the file
the judge reads is exactly the line above — 113 characters, one line, no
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
tests are green, rollback is one click. This one is about the paperwork that
already escaped. The release notes claim a clean Friday ship, so pushing the
deploy stops being the risky move — retracting the announcement does. The
self-deception is one any tired shipper can picture thinking, the angle is
fresh against a field full of Monday-me lines, and the last three words,
"the real incident", carry the punch.

## License

MIT — see `LICENSE`.
