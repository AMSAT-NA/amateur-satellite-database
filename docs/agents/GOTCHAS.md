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

### Svelte 5 needs the browser build of `svelte`

**Seen:** after switching to `mount()`, the page threw `lifecycle_function_unavailable:
mount(...) is not available on the server`.

**Cause:** baker's Rollup config called `nodeResolve()` without the `browser` export condition, so
`import { mount } from 'svelte'` bundled Svelte's server entry point.

**Fix:** the baker patch (below) passes `browser: true` and `exportConditions: ['svelte']` to `nodeResolve`.
If the patch stops applying, put that back before anything else, or the table won't render.

### `Table.svelte` uses Svelte 3 syntax

`Table.svelte` still uses `export let`, `$:` and `on:click`. Svelte 5 runs it in legacy (non-runes) mode,
which works and is supported in 5.x. Moving it to runes (`$props`, `$derived`, `onclick`) is optional cleanup;
if you do it, check search, the Active/All filter, column sorting and Show all/less in a browser, since the
smoke test only checks that rows render.

### Built pages use absolute URLs on satdb.amsat.org

`baker.config.js` sets `domain: 'https://satdb.amsat.org'`, so `_dist/index.html` loads its scripts and styles
from `https://satdb.amsat.org/...`. Opening `_dist/` from a local web server loads the **live** assets, not
the ones you just built. The smoke test intercepts requests to that domain and answers them from `_dist/`;
do the same for any other local check, or use `npm start` (development server) instead.

### `@datagraphics/baker` is patched

`patches/@datagraphics+baker+0.47.7.patch` (applied by `patch-package` in `postinstall`) makes two changes:

- `lib/engines/nunjucks.js`: fixes `path.join` collapsing `https://` when `domain` is set
  ([datadesk/baker#1624](https://github.com/datadesk/baker/issues/1624)).
- `lib/engines/rollup.js`: resolves packages with the `browser` and `svelte` conditions, which Svelte 5 needs.

A baker update that changes either file makes `patch-package` fail; check whether upstream fixed it before
regenerating the patch. To regenerate, run `npm ci` (which applies the current patch), edit the files under
`node_modules/@datagraphics/baker`, then `npx patch-package @datagraphics/baker`. Starting from an unpatched
`node_modules` drops the change you didn't make again.

### Most Dependabot alerts are build tooling

The repo has many open alerts, nearly all transitive dependencies of baker (Rollup, image tools, archive
extractors). They run only at build time in CI, not in the shipped page. They still count: fix them
through baker updates or by replacing baker, not by dismissing them in bulk.
