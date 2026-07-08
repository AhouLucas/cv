import { spawn } from 'child_process';
import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const PORT = 4173;
const URL = `http://localhost:${PORT}/`;

async function waitForServer(url, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('Preview server did not start in time');
}

async function run() {
  // Serve the already-built dist/ folder locally
  const server = spawn('npx', ['vite', 'preview', '--port', PORT, '--strictPort'], {
    stdio: 'inherit',
  });

  try {
    await waitForServer(URL);

    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    await page.goto(URL, { waitUntil: 'networkidle0' });

    // Optional: wait for a specific element to guarantee content painted
    // await page.waitForSelector('#root h1', { timeout: 5000 });

    const html = await page.content(); // full outerHTML incl. <!DOCTYPE>
    await browser.close();

    const outPath = path.resolve('dist', 'index.html');
    fs.writeFileSync(outPath, html);
    console.log('✔ Prerendered dist/index.html');
  } finally {
    server.kill();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});