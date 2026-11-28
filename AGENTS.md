# AGENTS.md — ID.2026.10.24 (project-specific ONLY)

**The canonical laws are NOT here.** They live in ONE place, for every project and every AI
vendor: **`D7460N-ai/D7460N.ai`** → [`AGENTS.md`](https://github.com/D7460N-ai/D7460N.ai/blob/main/AGENTS.md)
and [`.agents/skills/`](https://github.com/D7460N-ai/D7460N.ai/tree/main/.agents/skills)
(local clone: `~/D7460N.ai`). Never copy or restate them here.

**Conflict priority:** `D7460N-ai/D7460N.ai` AGENTS.md > this file. On conflict, surface it to
the user. **Never resolve silently.**

This file declares only what is TRUE OF THIS PROJECT and nothing else.

## 9. Project Structure

`index.html` at root: full-bleed Holy Grail via `<app-container>` (see the file itself).
Local CodePen project (`.codepen/`); not a git repository.

## 10. Files

- `index.html` — full DOM. `<link>` order = cascade/layer order.
- `assets/css/*.css` — one concern per file; `@layer` name = filename. Active = linked in
  `index.html`: `reset`, `layout`, `media`, `scrolling`, `typography`, `inputs`, `a11y`,
  `transitions`, `corners`, `color-scheme`, `color-theme-66ccff` (layer `color-theme`).
  Not linked: `diag.css` (temporary diagnostics), `radii.css`.
- `assets/js/*.js` — data-layer modules (loaded via `assets/js/app.js`).
- `assets/data/*.json` — page and shell data.
- `assets/images/` — images.

Previous local skill set (archived, non-canonical):
[`.agents/_archived/ID.2026.10.24-agents/`](https://github.com/D7460N-ai/D7460N.ai/tree/main/.agents/_archived/ID.2026.10.24-agents).
