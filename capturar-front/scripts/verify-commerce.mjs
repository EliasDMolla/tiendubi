// Run from capturar-front after npm run build.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const root = 'dist/capturar-front/browser';
const read = path => readFileSync(root + path, 'utf8');
const origin = 'https://tiendubi.com';
const urls = [...read('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const redirects = read('/_redirects').split(/\r?\n/);
const titles = new Set();
const descriptions = new Set();
assert.equal(new Set(urls).size, urls.length);
assert.ok(read('/robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));

for (const url of urls) {
  const path = new URL(url).pathname;
  const html = read(path.replace(/\/$/, '') + '/index.html');
  if (!path.startsWith('/comercios')) continue;
  assert.ok(redirects.includes(path + ' ' + path + '/index.html 200'), path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, path);
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), path);
  assert.ok(html.includes('property="og:url" content="' + url + '"'), path);
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), path);
  assert.ok(html.includes('name="robots" content="index,follow'), path);
  assert.ok(html.includes('$14.999 ARS/mes'), path);
  const schema = JSON.parse(html.match(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/s)[1]);
  const app = schema.mainEntity ?? schema['@graph'].find(node => node['@type'] === 'WebApplication');
  assert.equal(app.offers.price, 14999);
  assert.equal(app.offers.priceCurrency, 'ARS');
  titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
  descriptions.add(html.match(/name="description" content="([^"]+)"/)[1]);
  for (const [, link] of html.matchAll(/<a\b[^>]* href="(\/[^"]*)"/g)) {
    const target = new URL(link, origin);
    assert.ok(urls.includes(origin + target.pathname), link);
    if (target.hash) {
      const dest = read(target.pathname.replace(/\/$/, '') + '/index.html');
      assert.ok(dest.includes('id="' + target.hash.slice(1) + '"'), link);
    }
  }
  for (const [img] of html.matchAll(/<img\b[^>]+>/g)) {
    assert.match(img, /alt="[^"]+"/);
    assert.ok(existsSync(root + img.match(/ src="([^"]+)"/)[1]), img);
  }
}
assert.equal(titles.size, 16);
assert.equal(descriptions.size, 16);
console.log('Verified', titles.size, 'Commerce pages in', urls.length, 'sitemap entries.');
