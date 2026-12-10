import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, sep, extname } from 'node:path';
import { build } from 'vite';
import { chromium } from 'playwright';

const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.woff2':'font/woff2' };

for (const base of ['/', '/paceli-portfolio/']) {
 test(`production assets and navigation at ${base}`, async () => {
  const output = await mkdtemp(join(tmpdir(), 'paceli-deploy-'));
  let server, browser;
  try {
   await build({ ...(base === '/' ? {} : {base}), build:{ outDir:output, emptyOutDir:true }, logLevel:'silent' });
   const html = await readFile(join(output,'index.html'),'utf8');
   if (base === '/') assert.match(html, /src="\/assets\/[^"]+\.js"/);
   assert.match(html, /rel="canonical" href="https:\/\/eduardo\.paceli\.net\/"/);
   assert.match(html, /property="og:url" content="https:\/\/eduardo\.paceli\.net\/"/);
   assert.match(html, /property="og:image" content="https:\/\/eduardo\.paceli\.net\/eduardo-paceli\.jpg"/);
   assert.match(html, /name="twitter:url" content="https:\/\/eduardo\.paceli\.net\/"/);
   assert.match(html, /name="twitter:image" content="https:\/\/eduardo\.paceli\.net\/eduardo-paceli\.jpg"/);
   assert.match(await readFile(join(output,'sitemap.xml'),'utf8'), /<loc>https:\/\/eduardo\.paceli\.net\/<\/loc>/);
   assert.match(await readFile(join(output,'robots.txt'),'utf8'), /Sitemap: https:\/\/eduardo\.paceli\.net\/sitemap\.xml/);
   server = createServer(async (req,res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(output, pathname.slice(base.length) || 'index.html');
    if (!pathname.startsWith(base) || !file.startsWith(output + sep)) { res.writeHead(404).end(); return; }
    try { res.writeHead(200, {'Content-Type':types[extname(file)] || 'application/octet-stream'}).end(await readFile(file)); }
    catch { res.writeHead(404).end(); }
   });
   await new Promise(done => server.listen(0,'127.0.0.1',done));
   const origin = `http://127.0.0.1:${server.address().port}`;
   browser = await chromium.launch({channel:'chrome'});
   for (const width of [1440,390]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    const failures = [];
    page.on('pageerror', error => failures.push(error.message));
    page.on('requestfailed', request => failures.push(request.url()));
    page.on('response', response => { if (response.status() >= 400) failures.push(response.url()); });
    page.setDefaultTimeout(10000);
    await page.goto(origin + base);
    await page.getByRole('heading',{name:'Eduardo Paceli',exact:true}).waitFor();
    await page.locator('img').evaluateAll(images => images.forEach(img => {img.loading='eager';}));
    await page.waitForFunction(() => [...document.images].every(img => img.complete && img.naturalWidth > 0));
    await page.evaluate(() => document.fonts.ready);
    await page.locator('nav a[href="#experience"]').click();
    assert.equal(new URL(page.url()).hash,'#experience');
    assert.equal(new URL(page.url()).pathname,base);
    const assets = await page.evaluate(() => [
     ...[...document.images].map(img=>img.src),
     ...[...document.querySelectorAll('link[rel="icon"], link[rel="preload"][as="image"]')].map(link=>link.href),
    ]);
    for (const asset of assets) {
     const url = new URL(asset, page.url());
     assert.ok(url.pathname.startsWith(base), `Asset outside base: ${url}`);
     assert.equal((await page.request.get(url.href)).status(),200,url.href);
    }
    assert.deepEqual(failures,[]);
    await page.close();
   }
  } finally {
   await browser?.close();
   if (server) await new Promise(done => server.close(done));
   await rm(output,{recursive:true,force:true});
  }
 });
}
