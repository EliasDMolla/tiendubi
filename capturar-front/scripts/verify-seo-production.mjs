import { writeFileSync } from 'node:fs';
import { origin, sales } from '../src/app/features/landing/seo-pages.ts';
import { pages, checkMap, checkRobots, inspect, crossCheck } from './seo.mjs';
import { get, direct } from './seo-http.mjs';

const start = Date.now(), errors = [], warnings = [], incomplete = [], rows = [], variants = [];
const expected = process.env.EXPECTED_SHA;
function record(result) {
  warnings.push(...result.warnings);
  if (result.transient) incomplete.push(result.transient);
  return result;
}
async function version() {
  if (!expected) return true;
  const result = record(await get(origin + '/seo-version.txt?sha=' + encodeURIComponent(expected)));
  if (result.transient) return false;
  if (direct(result).length || result.body.trim() !== expected) {
    errors.push('La versión publicada no coincide con ' + expected);
    return false;
  }
  return true;
}
async function variant(url, dest) {
  const result = record(await get(url));
  const {chain} = result;
  variants.push({url,chain});
  if (!result.transient && (result.error || chain.length !== 2 || ![301,308].includes(chain[0].status)
      || chain[1].url !== dest || chain[1].status !== 200))
    errors.push(url + ' debe redirigir permanentemente en un salto a ' + dest);
}
async function audit() {
  if (!await version()) return;
  const map = record(await get(origin + '/sitemap.xml'));
  const robots = record(await get(origin + '/robots.txt'));
  errors.push(...direct(map), ...direct(robots));
  if (robots.body !== undefined) checkRobots(robots.body,errors);
  if (map.transient || map.error) return;
  const urls = checkMap(map.body,errors);
  const queue = [...new Set([...urls,...pages.keys()])];
  async function worker() {
    while (queue.length) {
      const url = queue.shift();
      const result = record(await get(url));
      const row = result.body !== undefined && result.chain.length === 1 ? inspect(result.body,url,result.header) : {url, errors:[]};
      row.chain = result.chain;
      row.incomplete = !!result.transient;
      row.errors.push(...direct(result));
      row.inSitemap = urls.includes(url);
      if (!row.inSitemap) row.errors.push('Falta en sitemap');
      rows.push(row);
      if (pages.has(url) && url !== origin + '/') await variant(url.slice(0,-1),url);
    }
  }
  await Promise.all(Array.from({length:4},worker));
  if (!incomplete.length) crossCheck(rows.filter(row => pages.has(row.url)));
  await variant('https://www.tiendubi.com/', origin + '/');
  await variant(origin + '/landing', sales.url);
  for (const path of ['/panel', '/panel/', '/auth', '/auth/verify-email', '/reset-password', '/mercadopago/callback']) {
    const result = record(await get(origin + path));
    if (!result.transient && (result.error || !/\bnoindex\b/i.test(result.header)))
      errors.push(path + ' sin X-Robots-Tag noindex');
  }
  const missing = record(await get(origin + '/comercios/seo-check-inexistente/'));
  if (!missing.transient && (missing.error || missing.chain.length > 1 || /<h1\b|rel="canonical"/i.test(missing.body) && missing.chain[0].status === 200))
    errors.push('Ruta inexistente con redirección o contenido indexable');
  else if (missing.chain[0]?.status === 200)
    warnings.push('Ruta inexistente con HTTP 200 y shell SPA. Revisar la navegación tras ejecutar JavaScript.');
  await version();
}
await audit();
for (const row of rows) {
  row.errors = [...new Set(row.errors)];
  errors.push(...row.errors.map(e => row.url + ' ' + e));
  delete row.ids;
  delete row.assets;
}
const report = {date:new Date(start), durationMs:Date.now()-start, expected, total:rows.length,
  ok:rows.filter(r => !r.incomplete && !r.errors.length).length, errors, warnings, incomplete, rows, variants};
writeFileSync('seo-report.json',JSON.stringify(report,null,2));
console.log(report.ok + '/' + report.total + ' OK, ' + errors.length + ' errores, ' + warnings.length + ' avisos. Ver seo-report.json');
for (const message of [...warnings,...errors].slice(0, 40)) console.error(message);
process.exitCode = errors.length ? 1 : incomplete.length ? 2 : 0;

