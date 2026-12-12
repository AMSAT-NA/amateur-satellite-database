A searchable, sortable table listing all the ham satellites in space

## Requirements

- [Node.js](https://nodejs.org/en/) version 24 or later.
- [Node Package Manager](https://www.w3schools.com/whatis/whatis_npm.asp)

## Contributing

Clone the repository and move into the directory. Install the static-site framework.

```bash
npm install
```

Kickstart the local development server.

```bash
npm start
```

Visit localhost:3000 in your web browser. Changes you make the source code should appear immediately. Commit and push them to the repository's main branch and they will be automatically built and deployed by GitHub Actions.

## Deployment

The site is hosted on Cloudflare Pages and deployed via GitHub Actions on every push to `main` — see [DEPLOYMENT.md](DEPLOYMENT.md) for how the pipeline works, one-time Cloudflare project setup, required secrets/variables, and troubleshooting.

## Checks, updates and security

Every pull request builds the site and runs a browser smoke test (`test/`) that fails unless the satellite table renders. Dependabot keeps npm packages and GitHub Actions up to date (patch and minor updates merge automatically once the checks pass), and CodeQL scans the code. Conventions for agents and contributors: [docs/agents/](docs/agents/index.md).

## About the site

This site is generated using [`@datagraphics/baker`](https://github.com/datadesk/baker), a build tool by and for the Los Angeles Times. The Times uses it to build the static pages published at latimes.com/projects. You can use it however you'd like.

An example of how The Times puts the package to use is available at datadesk/baker-example-page-template.
