# oosouji

Single-page year-end deep cleaning checklist for a 2LDK home (`ゆーじ` and `ち`).

No build step or backend is required. Task completion, assignee overrides, and active filters are stored in the browser via `localStorage`.

## Features

- 38 pre-seeded tasks grouped across 8 areas (`キッチン`, `浴室`, `トイレ・洗面`, `リビング・ダイニング`, `寝室`, `各自デスク`, `ベランダ・窓`, `玄関・廊下`)
- Overall progress bar plus per-assignee completion counts (`ゆーじ`, `ち`, `ふたり`)
- One-tap assignee switching on every task row
- Filters by assignee, area, and incomplete-only status
- Automatic `localStorage` persistence with confirmation dialogs for resetting progress or defaults

## Local Preview

Serve the repository root with any static HTTP server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deployment

### Cloudflare Pages (recommended for private repositories)

Because `bono-bono-bono-bono` is on the GitHub Free plan, GitHub Pages is not available for private repositories. Deploy directly with Cloudflare Pages (matching `hikkosi`):

1. Connect `bono-bono-bono-bono/oosouji` in Cloudflare Pages.
2. Leave the **Build command** empty.
3. Set the **Build output directory** to `/` (or `.`).

### GitHub Pages

A workflow is included at [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). If the repository is made public or the organization upgrades to GitHub Team/Pro:

1. Open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Run the workflow manually from the **Actions** tab (and optionally re-enable the `push` trigger in the workflow).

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
- Edit `src/tasks.js` to customize the default checklist items or assignees.
