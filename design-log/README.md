# Design log

One folder per iteration: `notes.md` plus the stills and GIFs.

## Add an iteration

1. Copy `TEMPLATE.md` to `design-log/NN-short-name/notes.md`.
2. Add `{ "folder": "NN-short-name", "ref": "working" }` to `iterations.json`.
3. Run `npm run capture -- NN`.
   For a draft page outside the app, add `"page": "path/to/page/"`; each `.card` on it is saved as a still.
4. After committing the code, replace `"working"` with the commit ID, so the images can be recreated.

## Refine

- **Words:** edit any `notes.md`.
- **Shots:** edit the `story` function in `scripts/capture.mjs`, then run `npm run capture`. Delete old images you no longer want; the script only overwrites files with the same name.
- **Before an experiment you might throw away:** add it as an iteration and capture it first.

Capturing needs Google Chrome installed. Images are 390x844 points (stills at 2x, GIFs at 1x), without the phone frame. The grey dot marks where the pointer is.
