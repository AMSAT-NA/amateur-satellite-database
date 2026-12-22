---
type: Index
title: Agents — Conventions & Guidance
description: How amateur-satellite-database (satdb.amsat.org) is built, checked, deployed and kept up to date, for AI agents and people alike.
tags: [agents, index]
timestamp: 2026-12-13T00:00:00Z
---

# Agents — Conventions & Guidance

Read this before opening an issue or PR. Where this folder says nothing, follow the org-wide
standards in `docs/agents/` in the AMSAT IT Internal repo (private).

# What this repo is

A static site, [satdb.amsat.org](https://satdb.amsat.org): one searchable, sortable table of amateur
satellites and their frequencies. It is built with [Vite](https://vite.dev/) and Svelte 5:
`index.html` is the page (plain HTML, all text and meta tags in it), `styles/app.scss` its styles, and
`scripts/app.js` mounts one Svelte component, `scripts/components/Table.svelte`, with `mount()`. Files in
`public/` are copied to the site unchanged (stable URLs, e.g. the social image). The data is **not** in this repo:
the page fetches `amsat-all-frequencies.json` from GitHub in the browser at load time.

# In short

- **Build:** `npm ci && npm run build` → `_dist/`. `npm start` runs the dev server on port 3000. Node 24 (see `package.json`
  engines and the workflow). Config: `vite.config.js`. All packages are devDependencies; nothing from npm ships except
  what Vite bundles (Svelte's runtime).
- **Checks (`deploy.yml`, every PR):** build, then a **browser smoke test** (`test/`, Playwright) that loads `_dist/`
  in Chromium and fails unless the table renders. Run it locally with
  `cd test && npm ci && npx playwright install chromium && npm run smoke` after a build.
- **Deploy:** pushes to `main` (and `workflow_dispatch`) deploy `_dist/` to Cloudflare Pages. See [DEPLOYMENT.md](../../DEPLOYMENT.md).
- **Dependencies:** Dependabot (`.github/dependabot.yml`) for npm (`/` and `/test`) and GitHub Actions, 3-day cooldown.
  `dependabot-automerge.yml` squash-merges patch/minor updates once the build and smoke test pass, then dispatches
  the deploy. Majors wait for review. Org standard: `REPO-SECURITY.md` and
  `IMAGE-UPDATES.md` in the AMSAT IT Internal repo.
- **Security:** CodeQL (`codeql.yml`, actions + JavaScript/Svelte) on PRs, `main` and weekly. Dependabot alerts and
  security updates on. Secret scanning and push protection are repo settings an admin turns on (see `REPO-SECURITY.md`).
- **Branches and merges:** work on a branch and open a PR to `main`; don't push to `main` directly.
- **Public repo:** never commit secrets, and never name or link private repos (say "AMSAT IT Internal repo"). Deploy credentials are org-level secrets/variables (see DEPLOYMENT.md).

# Concepts

- [GOTCHAS.md](GOTCHAS.md) - Problems already hit in this repo (blank page on a green build, Svelte 5, the move off baker) and their fixes
