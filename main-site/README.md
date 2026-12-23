# uwuBoard

A ClickUp × Trello-style kanban web app

## Features

- **Accounts** — register/login with username + password; 30-day sessions
- **Guest mode** — no account needed; boards persist in `localStorage`; export/import JSON to move between browsers
- **Boards** — unlimited boards per user; rename, delete
- **Columns** — editable number of columns; rename, delete, reorder via drag
- **Cards** — titles, descriptions, due dates, priority flags, colour labels, checklists, drag-and-drop between columns
- **Report a bug** — from the edge tray, with Screenshot a page and a report ID, sent through a Telegram bot (`js/bug-report.js`, `api/bug-report.js`; `BUG-REPORT-SETUP.md` at the top of the repo says how to set it up)
- **PWA** — installable and offline-capable
- **Liquid glass UI**: `#ccffcc` brand, see below

## Liquid glass

The sidebar, the floating controls, toasts and windows are liquid glass, to
`docs/liquid-glass-spec.md` at the repo root: they bend the page behind them
in Chromium, and are frosted with lit edges elsewhere. Columns and cards are
content, so they stay plain. `js/glass-page.js`, `js/glass-blobs.js` and `liquid-glass.css` are
copied from the spec unchanged; `js/glass.js` says what is glass here.
Graphics Low in the Theme window brings back the plain frosted glass.