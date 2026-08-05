# Vibecoded with ClaudeCode

## Paper Techō — a paper diary in your browser

**Live: https://paper-techo.vercel.app**

*Techō (手帳) is Japanese for a personal planner — a nod to Japanese
planners being the most sophisticated of them all.*

A skeuomorphic daily planner-journal: one page per day, written by hand.
No accounts, no sync, no AI autofill, no tracking — the whole point is the
enthusiasm and involvedness of keeping a real paper diary. Everything you
write stays in your own browser (IndexedDB), like Excalidraw.

### Features

- **One page per date** with a 3D page-turn between days (← / → keys, swipe on touch, or the calendar)
- **Dried-ink lock** — past days open read-only, with an unlock for corrections
- **Weather tints** — the day's weather washes the writing trays: honey, sage, pewter, rain blue, or ice
- **Stationery settings** — accent inks, paper tones, handwriting fonts, week start, spiral binding
- **Synthesized sounds** — page-flip swoosh, pencil ticks, water blips (Web Audio, no files; mutable)
- **Backup** — export/import your whole journal as JSON from the Stationery panel
- A vintage fountain-pen cursor, coffee stains, and a fold crease, because paper has character

### Development

```sh
npm install
npm run dev     # local dev server
npm run build   # static production build in dist/
```

Vite + React + TypeScript. No backend — deploy `dist/` to any static host.

### Data

Journal pages live in the browser's IndexedDB under one record per date.
Clearing site data deletes the journal; use **Stationery → Export backup**
for a portable JSON copy.
