---
type: Index
title: Agents — Conventions & Guidance
description: How amateur-satellite-database (satdb.amsat.org) is built, checked, deployed and kept up to date, for AI agents and people alike.
tags: [agents, index]
timestamp: 2026-12-13T00:00:00Z
---

# Agents — Conventions & Guidance

Read this before opening an issue or PR. Where this folder says nothing, follow the org-wide
standards in [AMSAT-NA/amsat-it-infra `docs/agents/`](https://github.com/AMSAT-NA/amsat-it-infra/tree/main/docs/agents).

# What this repo is

A static site, [satdb.amsat.org](https://satdb.amsat.org): one searchable, sortable table of amateur
satellites and their frequencies. It is built with [`@datagraphics/baker`](https://github.com/datadesk/baker)
(Nunjucks pages, a Rollup + Svelte 5 bundle). The table is one Svelte component,
`scripts/components/Table.svelte`, mounted with `mount()` by `scripts/app.js`. The data is **not** in this repo:
the page fetches `amsat-all-frequencies.json` from GitHub in the browser at load time.

# In short

- **Build:** `npm ci && BAKER_PATH_PREFIX=/ npm run build` → `_dist/`. Node 24 (see `package.json` engines and the workflow).
- **Checks (`deploy.yml`, every PR):** build, then a **browser smoke test** (`test/`, Playwright) that loads `_dist/`
  in Chromium and fails unless the table renders. Run it locally with
  `cd test && npm ci && npx playwright install chromium && npm run smoke` after a build.
- **Deploy:** pushes to `main` (and `workflow_dispatch`) deploy `_dist/` to Cloudflare Pages. See [DEPLOYMENT.md](../../DEPLOYMENT.md).
- **Dependencies:** Dependabot (`.github/dependabot.yml`) for npm (`/` and `/test`) and GitHub Actions, 3-day cooldown.
  `dependabot-automerge.yml` squash-merges patch/minor updates once the build and smoke test pass, then dispatches
  the deploy. Majors wait for review. Org standard: amsat-it-infra `REPO-SECURITY.md` and `IMAGE-UPDATES.md`.
- **Security:** CodeQL (`codeql.yml`, actions + JavaScript/Svelte) on PRs, `main` and weekly. Dependabot alerts and
  security updates on. Secret scanning and push protection are repo settings an admin turns on (see `REPO-SECURITY.md`).
- **Branches and merges:** work on a branch and open a PR to `main`; don't push to `main` directly.
- **Public repo:** never commit secrets. Deploy credentials are org-level secrets/variables (see DEPLOYMENT.md).

# Concepts

- [GOTCHAS.md](GOTCHAS.md) - Problems already hit in this repo (baker patch, absolute URLs in the build, Svelte 5 upgrade) and their fixes
