import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { canonicalUrl, home, shop } from '../src/app/features/landing/seo-pages.ts';
import { inspect, checkMap, sitemap } from './seo.mjs';
import { direct, get } from './seo-http.mjs';

const html = path => readFileSync('dist/capturar-front/browser' + path + 'index.html','utf8');
const original = html(shop.path);
const old = shop.url.slice(0,-1);
const canonical = '<link rel="canonical" href="' + shop.url + '">';

test('normaliza sólo páginas registradas', () => {
  assert.equal(canonicalUrl('http://www.tiendubi.com//comercios///?utm_source=a#precio'),shop.url);
  for (const path of ['/auth','/panel','/api/x','/foto.webp','https://ordenapp.ar/']) {
    assert.throws(() => canonicalUrl(path));
  }
});

for (const [name, value] of [['privada',home.url+'panel/'],['omitida',''],['duplicada',home.url],['sin barra',old]]) {
  test('sitemap: ' + name, () => {
    const errors = [];
    checkMap(sitemap.replace(shop.url,value),errors);
    assert.ok(errors.length);
  });
}

for (const [name, body, reason] of [
  ['canonical anterior',original.replace(canonical,canonical.replace(shop.url,old)), 'canonical'],
  ['canonical duplicado',original.replace(canonical,canonical+canonical),'canonical'],
  ['noindex',original.replace('index,follow','noindex,follow'),'noindex'],
  ['enlace',original.replace('/comercios/#precio','/comercios#precio'),'enlace'],
  ['schema',original.replace('"url":"'+shop.url+'"','"url":"'+old+'"'),'WebPage'],
  ['sin prerender','<app-root></app-root>','prerenderizado'],
  ['home en ruta inexistente',html('/'),'fallback home']
]) test(name, () => {
  const url = name.startsWith('home') ? home.url+'inexistente/' : shop.url;
  assert.ok(inspect(body,url).errors.some(e => e.includes(reason)));
});

test('301 de la URL del sitemap original seguido de 200 no es un 200 directo', async () => {
  const result = await get(old, async (url, options) => {
    assert.equal(options.redirect,'manual');
    return url === old ? Response.redirect(shop.url,301) : new Response(original);
  });
  assert.deepEqual(result.chain.map(r => r.status),[301,200]);
  assert.ok(direct(result).length);
});

test('bucle', async () => {
  assert.match((await get(old, async () => Response.redirect(old,301))).error,/Bucle/);
});
