# ValideX-AI — Webapp (branch: webapp/add-index)

This branch adds a minimal single-page webapp (index.html + CSS + JS) as a starting point.

How to run locally
- Option A: open index.html directly in your browser (double-click or `open index.html`).
- Option B: serve with a simple HTTP server (recommended to avoid CORS issues):
  - Using npm: `npm install -g serve` then `serve .`
  - Using npx: `npx http-server -c-1` or `npx serve .`
- The page includes a textarea and a demo "Validate" button that runs client-side checks (JSON parse + simple heuristics).

What I will push
- New branch: `webapp/add-index`
- Files: `index.html`, `css/styles.css`, `src/app.js`, and this README update.
- Commit message: "Add minimal webapp (index.html, styles, client JS) — webapp/add-index"

Next steps
- Confirm and I will push these files to the branch and create the commit(s).
- After I push, I can open a PR (with a draft description) if you want.
- If you'd like a different design, specific validation logic, or to wire this to an API, tell me what to change before I push.
