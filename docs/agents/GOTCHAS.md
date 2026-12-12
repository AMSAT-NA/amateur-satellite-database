---
type: Gotchas
title: Gotchas
description: Real problems hit in amateur-satellite-database and how to handle them.
tags: [agents, gotchas]
timestamp: 2026-12-12T00:00:00Z
---

# Gotchas

### A green build can still ship a blank page

**Seen:** Dependabot's Svelte 3 → 5 security update (PR #3) built cleanly, but the page threw
`Cannot use 'in' operator to search for 'Symbol($state)' in undefined` and rendered no rows.

**Cause:** `scripts/app.js` creates the table with `new Table({ target, props })`, the Svelte 3/4
component API. Svelte 5 replaced it with `mount(Table, { target, props })`. The compiler doesn't catch it.

**Fix:** that's why CI runs the browser smoke test (`test/smoke.mjs`) and why auto-merge waits for it.
A Svelte major upgrade has to change `app.js` (and check `Table.svelte`, which uses Svelte 3 syntax such as
`export let`) in the same PR. Svelte 3 is end of life, and its open security alerts are fixed only in 5.x.

### Built pages use absolute URLs on satdb.amsat.org

`baker.config.js` sets `domain: 'https://satdb.amsat.org'`, so `_dist/index.html` loads its scripts and styles
from `https://satdb.amsat.org/...`. Opening `_dist/` from a local web server loads the **live** assets, not
the ones you just built. The smoke test intercepts requests to that domain and answers them from `_dist/`;
do the same for any other local check, or use `npm start` (development server) instead.

### `@datagraphics/baker` is patched

`patches/@datagraphics+baker+0.47.7.patch` (applied by `patch-package` in `postinstall`) fixes `path.join`
collapsing `https://` when `domain` is set ([datadesk/baker#1624](https://github.com/datadesk/baker/issues/1624)).
A baker update that changes `lib/engines/nunjucks.js` makes `patch-package` fail; check whether the
upstream fix landed before regenerating the patch.

### Most Dependabot alerts are build tooling

The repo has many open alerts, nearly all transitive dependencies of baker (Rollup, image tools, archive
extractors). They run only at build time in CI, not in the shipped page. They still count: fix them
through baker updates or by replacing baker, not by dismissing them in bulk.
