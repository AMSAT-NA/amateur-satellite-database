A searchable, sortable table listing all the ham satellites in space

## Requirements

- [Node.js](https://nodejs.org/en/) version 24 or later.
- [Node Package Manager](https://www.w3schools.com/whatis/whatis_npm.asp)

## Contributing

Clone the repository and move into the directory. Install the dependencies.

```bash
npm install
```

Kickstart the local development server.

```bash
npm start
```

Visit localhost:3000 in your web browser. Changes you make to the source code appear immediately. To build the site as it is deployed, run `npm run build`, which writes `_dist/`. Changes merged to the main branch are built and deployed automatically by GitHub Actions.

## Deployment

The site is hosted on Cloudflare Pages and deployed via GitHub Actions on every push to `main` — see [DEPLOYMENT.md](DEPLOYMENT.md) for how the pipeline works, one-time Cloudflare project setup, required secrets/variables, and troubleshooting.

## Checks, updates and security

Every pull request builds the site and runs a browser smoke test (`test/`) that fails unless the satellite table renders. Dependabot keeps npm packages and GitHub Actions up to date (patch and minor updates merge automatically once the checks pass), and CodeQL scans the code. Conventions for agents and contributors: [docs/agents/](docs/agents/index.md).

## About the site

The page is `index.html`, with one [Svelte](https://svelte.dev/) component (`scripts/components/Table.svelte`) that draws the table. [Vite](https://vite.dev/) builds it. The site used to be built with the Los Angeles Times' [`@datagraphics/baker`](https://github.com/datadesk/baker); it moved to Vite in December 2026 because baker is no longer updated and pulled in many outdated build tools.
