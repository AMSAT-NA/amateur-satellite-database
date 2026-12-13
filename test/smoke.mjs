// Smoke test: load the built site (_dist) in Chromium and check that the
// satellite table actually renders. A build that succeeds can still ship a
// blank page (e.g. a Svelte major that changes the component API), so CI runs
// this on every PR, including Dependabot's.
//
// The page is loaded as https://satdb.amsat.org/ and every request to that
// domain is answered from _dist instead of the network, so the check runs on
// the files just built. The satellite data itself is still fetched from
// GitHub, as on the live site.
//
// Usage: node smoke.mjs <path-to-_dist>
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const SITE = 'https://satdb.amsat.org';
const MIN_ROWS = 20;

const dist = resolve(process.argv[2] ?? '../_dist');
if (!existsSync(join(dist, 'index.html'))) {
  console.error(`No index.html in ${dist}. Run the build first.`);
  process.exit(2);
}

const browser = await chromium.launch();
const errors = [];
try {
  const page = await browser.newPage();
  await page.route(`${SITE}/**`, (route) => {
    let path = decodeURIComponent(new URL(route.request().url()).pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = join(dist, path);
    if (!file.startsWith(dist) || !existsSync(file)) {
      return route.fulfill({ status: 404, body: 'not found' });
    }
    return route.fulfill({ path: file });
  });
  page.on('pageerror', (e) => errors.push(`page error: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console error: ${m.text()}`);
  });

  await page.goto(`${SITE}/`, { waitUntil: 'networkidle' });
  const rows = page.locator('#table-container tbody tr');
  await rows.nth(MIN_ROWS - 1).waitFor({ timeout: 20_000 }).catch(() => {});
  const count = await rows.count();

  console.log(`Table rows rendered: ${count}`);
  if (errors.length) console.log(errors.join('\n'));
  if (count < MIN_ROWS) {
    console.error(`FAIL: expected at least ${MIN_ROWS} rows in #table-container.`);
    process.exitCode = 1;
  } else if (errors.some((e) => e.startsWith('page error'))) {
    console.error('FAIL: uncaught error on the page.');
    process.exitCode = 1;
  } else {
    console.log('OK');
  }
} finally {
  await browser.close();
}
