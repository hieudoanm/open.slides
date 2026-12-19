/**
 * E2E screenshot capture — renders the static export (out/) in headless
 * Chromium and saves 16:9 PNGs into ../screenshots/.
 *
 * The production build lives under the `/open.slides` basePath, so this script
 * serves `out/` with that prefix stripped — same URLs GitHub Pages uses.
 *
 * Usage: pnpm e2e:screenshots   (run `pnpm build` first if out/ is stale)
 */

import { createServer } from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
let chromium;
for (const spec of [
  'playwright',
  '@playwright/test',
  process.env.PLAYWRIGHT_PKG,
].filter(Boolean)) {
  try {
    ({ chromium } = require(spec));
    break;
  } catch {
    // try next candidate
  }
}
if (!chromium) {
  console.error(
    'playwright not found — run `pnpm add -D playwright` in packages/landing'
  );
  process.exit(1);
}

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT_DIR = join(ROOT, 'out');
const SHOTS_DIR = join(ROOT, 'screenshots');
const LIGHT_THEME = 'open-slides-light';
const BASE_PATH = '/open.slides';
const PAGES = [{ path: '/', name: 'home' }];
const VIEWPORT = { width: 1600, height: 900 };

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

async function resolveFile(urlPath) {
  let pathname = decodeURIComponent(urlPath);
  if (pathname.startsWith(BASE_PATH))
    pathname = pathname.slice(BASE_PATH.length) || '/';
  const file = normalize(join(OUT_DIR, pathname));
  if (!file.startsWith(OUT_DIR)) return null;
  const fileStat = await stat(file).catch(() => null);
  if (fileStat?.isDirectory()) {
    const index = join(file, 'index.html');
    return (await stat(index).catch(() => null))?.isFile() ? index : null;
  }
  return fileStat?.isFile() ? file : null;
}

function serve() {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      const file = await resolveFile(new URL(req.url, 'http://x').pathname);
      if (!file) {
        res.writeHead(404).end('not found');
        return;
      }
      res.writeHead(200, {
        'content-type': MIME[extname(file)] ?? 'application/octet-stream',
      });
      res.end(await readFile(file));
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

const server = await serve();
const port = server.address().port;
const base = `http://127.0.0.1:${port}${BASE_PATH}`;

try {
  await mkdir(SHOTS_DIR, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
  });

  for (const [index, { path, name }] of PAGES.entries()) {
    const url = `${base}${path}`;
    const response = await page.goto(url, { waitUntil: 'networkidle' });
    if (!response || !response.ok())
      throw new Error(`${url} → HTTP ${response?.status()}`);
    await page.evaluate((theme) => {
      localStorage.setItem('open-slides-theme', theme);
      document.documentElement.setAttribute('data-theme', theme);
    }, LIGHT_THEME);
    await page.waitForTimeout(500);
    const file = `${String(index).padStart(2, '0')}-${name}.png`;
    await page.screenshot({ path: join(SHOTS_DIR, file) });
    console.log(`saved screenshots/${file} (${url})`);
  }

  await browser.close();
} finally {
  server.close();
}
