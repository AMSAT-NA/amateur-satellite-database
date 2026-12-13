---
type: Gotchas
title: Gotchas
description: Real problems hit in amateur-satellite-database and how to handle them.
tags: [agents, gotchas]
timestamp: 2026-12-13T00:00:00Z
---

# Gotchas

### A green build can still ship a blank page

**Seen:** Dependabot's Svelte 3 → 5 security update (PR #3) built cleanly, but the page threw
`Cannot use 'in' operator to search for 'Symbol($state)' in undefined` and rendered no rows.

**Cause:** `scripts/app.js` created the table with `new Table({ target, props })`, the Svelte 3/4
component API. Svelte 5 replaced it with `mount(Table, { target, props })`. The compiler doesn't catch it.

**Fix:** the site is on Svelte 5 now and `app.js` uses `mount()`. CI runs the browser smoke test
(`test/smoke.mjs`) on every PR, and auto-merge waits for it, so a change like this can't ship a blank page.

### `Table.svelte` uses Svelte 3 syntax

`Table.svelte` still uses `export let`, `$:` and `on:click`. Svelte 5 runs it in legacy (non-runes) mode,
which works and is supported in 5.x. Moving it to runes (`$props`, `$derived`, `onclick`) is optional cleanup;
if you do it, check search, the Active/All filter, column sorting and Show all/less in a browser, since the
smoke test only checks that rows render.

### The site moved from baker to Vite (December 2026)

`@datagraphics/baker` 0.47.7 (February 2025) was its last release. It pinned Svelte 3, Rollup 2, Puppeteer 13
and the old imagemin tools, which accounted for nearly all of the repo's ~50 Dependabot alerts, and it needed a
`patch-package` patch to build at all. With one page and one component there was little to keep, so the build
moved to Vite. What changed for anyone used to baker:

- No Nunjucks or `_data/*.aml`: the headline, byline, intro text and meta tags are written straight into
  `index.html`. The footer year is filled at build time by a tiny plugin in `vite.config.js` (`%BUILD_YEAR%`).
- Images live in `public/assets/images/` and keep their names (no hash), so the social image URL in the
  meta tags stays stable. Scripts and styles are hashed under `_dist/assets/`.
- Asset URLs in `_dist/index.html` are root-relative (`/assets/...`), not absolute on satdb.amsat.org. Any
  static server pointed at `_dist/` (e.g. `npm run preview`) serves the files just built.
- No legacy `nomodule` bundle: Vite targets current browsers.
- The old `docs/index.html`, `docs/scripts/` and friends were a stale 2022 build of the original
  palewire site that baker re-published at `/docs/`. They are gone; `docs/agents/` stays.

### Dependabot alerts on build tooling still count

Build-only packages (Vite, Sass, the Svelte compiler) never ship in the page, but their alerts still count:
fix them through updates, not by dismissing them in bulk. After the move to Vite, `npm audit` was clean.
