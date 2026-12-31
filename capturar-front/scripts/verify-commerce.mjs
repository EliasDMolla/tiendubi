import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pages, checkMap, checkRobots, inspect, crossCheck } from './seo.mjs';

const root = 'dist/capturar-front/browser';
const read = path => readFileSync(root + path, 'utf8');
const errors = [];
checkMap(read('/sitemap.xml'), errors);
checkRobots(read('/robots.txt'), errors);
const manifest = JSON.parse(read('/../prerendered-routes.json')).routes;
for (const path of Object.keys(manifest)) {
  if (![...pages.values()].some(p => '/' + p.route === path)) errors.push('Fuera del registro: ' + path);
}
const headers = read('/_headers');
for (const scope of ['/panel/*', '/auth*', '/reset-password*', '/mercadopago/callback*']) {
  if (!headers.replace(/\r/g, '').includes(scope + '\n  X-Robots-Tag: noindex'))
    errors.push('Falta protección noindex en ' + scope);
}
const redirects = read('/_redirects').trim().split(/\r?\n/).filter(line => line && !line.startsWith('#'));
if (!existsSync(root + '/index.csr.html') || redirects.at(-1) !== '/* /index.csr.html 200')
  errors.push('Revisar fallback de Angular');
for (const rule of redirects) {
  const [from] = rule.split(/\s+/);
  if ([...pages.values()].some(page => page.path === from || page.path === from + '/'))
    errors.push('Regla sobre página prerenderizada: ' + rule);
}
for (const block of headers.split(/(?=^\/)/m)) {
  if (/noindex|none/i.test(block) && !/^\/(panel|auth|reset-password|mercadopago\/callback)/.test(block))
    errors.push('Revisar _headers: ' + block);
}
const rows = [];
for (const {url, path, route, prerender} of pages.values()) {
  if (!prerender || !manifest['/' + route] || !existsSync(root + path + 'index.html')) {
    errors.push(url + ' sin prerenderizar');
    continue;
  }
  const row = inspect(read(path + 'index.html'), url);
  for (const asset of row.assets) if (!existsSync(root + asset)) row.errors.push('Falta ' + asset);
  rows.push(row);
}
crossCheck(rows);
for (const row of rows) for (const error of new Set(row.errors)) errors.push(row.url + ' ' + error);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('SEO OK:', rows.length, 'páginas');
  if (process.env.COMMIT_REF) writeFileSync(root + '/seo-version.txt', process.env.COMMIT_REF);
}
