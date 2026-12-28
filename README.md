# oosouji

Single-page year-end deep cleaning checklist for a 2LDK home (`ゆーじ` and `ち`).

No build step or backend is required. Task completion, assignee overrides, and active filters are stored in the browser via `localStorage`.

## Features

- 84 pre-seeded tasks organized into 5 ordered steps (`しまう` → `捨てる・整理` → `ホコリを落とす` → `洗う・磨く` → `床・仕上げ`)
- Tasks within each step are grouped across 9 areas (`キッチン`, `浴室`, `トイレ・洗面`, `リビング・ダイニング`, `寝室`, `各自デスク`, `ベランダ・窓`, `玄関・廊下`, `メンテ・年末整理`)
- Overall progress bar plus per-assignee completion counts (`ゆーじ`, `ち`, `ふたり`)
- One-tap assignee switching on every task row
- Filters by assignee, step, area, and incomplete-only status
- Automatic `localStorage` persistence with confirmation dialogs for resetting progress or defaults

## Local Preview

Serve the repository root with any static HTTP server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deployment

Deployed automatically to GitHub Pages on every push to `main` via [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml):

- Live URL: <https://bono-bono-bono-bono.github.io/oosouji/>

You can also trigger a deployment manually from the **Actions** tab.

## Project Structure

```text
.
├── .github/workflows/deploy-pages.yml
├── index.html
├── styles.css
└── src/
    ├── app.js       # Rendering and event wiring
    ├── state.js     # Pure state helpers and filtering
    ├── storage.js   # localStorage persistence
    └── tasks.js     # Initial 2LDK task definitions
```

## Notes

- Data is saved per browser and device (`localStorage` key: `oosouji.state.v1`). It is not synced automatically across phones or browsers.
- Edit `src/tasks.js` to customize the default checklist items, steps, or assignees.
