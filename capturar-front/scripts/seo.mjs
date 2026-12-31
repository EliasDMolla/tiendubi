import { parse } from 'parse5';
import { origin, seoPages, home, shop } from '../src/app/features/landing/seo-pages.ts';

export const pages = new Map(seoPages.filter(p => p.indexable).map(p => [p.url, p]));
export const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  [...pages.keys()].map(url => '  <url><loc>' + url + '</loc></url>\n').join('') + '</urlset>\n';

export function checkMap(xml, errors) {
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  if (xml.replace(/\r/g, '').trim() !== sitemap.trim()) errors.push('sitemap.xml distinto al generado');
  if (new Set(urls).size !== urls.length || pages.size !== seoPages.filter(p => p.indexable).length)
    errors.push('URLs duplicadas');
  for (const url of pages.keys()) if (!urls.includes(url)) errors.push('Falta ' + url);
  for (const url of urls) if (!pages.has(url)) errors.push('URL no canónica o privada: ' + url);
  return urls;
}

export function checkRobots(body, errors) {
  if (!body.includes('Sitemap: ' + origin + '/sitemap.xml') || !/^Allow:\s*\/\s*$/mi.test(body))
    errors.push('robots.txt: revisar Allow y Sitemap');
  for (const [,rule] of body.matchAll(/^Disallow:[ \t]*(\S+)/gmi)) {
    if (!['/panel','/auth','/reset-password','/mercadopago/callback'].includes(rule))
      errors.push('robots.txt: revisar bloqueo ' + rule);
  }
}

export function inspect(html, url, header = '') {
  const errors = [], links = [], assets = [], ids = [], nodes = [];
  const expected = pages.get(url);
  function walk(node) {
    if (node.tagName) nodes.push({ tag: node.tagName, node,
      ...Object.fromEntries(node.attrs.map(a => [a.name, a.value])) });
    node.childNodes?.forEach(walk);
  }
  walk(parse(html));
  const all = tag => nodes.filter(n => n.tag === tag);
  const text = n => n?.value ?? n?.childNodes?.map(text).join('') ?? '';
  const visible = n => ['script','style','noscript'].includes(n.tagName) ? '' :
    n.value ?? n.childNodes?.map(visible).join(' ') ?? '';
  const meta = key => all('meta').filter(n => (n.property || n.name)?.toLowerCase() === key);
  const title = text(all('title')[0]?.node).trim();
  const description = meta('description')[0]?.content;
  const canonical = all('link').filter(n => n.rel?.toLowerCase().split(/\s+/).includes('canonical'));
  const h1 = text(all('h1')[0]?.node).trim();
  const robots = [...meta('robots'), ...meta('googlebot')].map(n => n.content).join(',');
  if (!expected || canonical.length !== 1 || canonical[0].href !== url) errors.push('canonical incorrecto o duplicado');
  if (meta('og:url').length !== 1 || meta('og:url')[0].content !== url) errors.push('og:url');
  if (!title || title !== expected?.title || (url !== home.url && title === home.title)) errors.push('title o fallback home');
  if (!description || description !== expected?.description || meta('description').length !== 1) errors.push('description');
  if (!h1 || all('h1').length !== 1 || /404|no encontrad/i.test(title + h1)) errors.push('H1 o soft 404');
  const size = visible(all('body')[0].node).replace(/\s+/g,' ').trim().length;
  if (size < 400) errors.push('contenido prerenderizado insuficiente');
  if (/\b(noindex|none)\b/i.test(robots + ',' + header)) errors.push('noindex');
  if (!meta('og:image').length || !meta('twitter:card').length) errors.push('metadatos sociales');

  function reference(value, resource = false) {
    if (!value) return;
    let target;
    try { target = new URL(value, value.startsWith('#') ? url : home.url); }
    catch { errors.push('URL inválida ' + value); return; }
    if (!['tiendubi.com','www.tiendubi.com'].includes(target.hostname)) return;
    if (target.origin === origin && target.pathname === "/auth" && !resource) return;
    if (resource) assets.push(target.pathname);
    else if (!pages.has(target.origin + target.pathname)) errors.push('enlace no canónico ' + value);
    else links.push(target.origin + target.pathname + target.hash);
  }
  for (const n of nodes) {
    if (n.id) ids.push(n.id);
    if (n.tag === 'a') reference(n.href);
    if (n.src) reference(n.src, true);
    if (n.tag === 'link' && /^(stylesheet|icon|modulepreload|preload)$/.test(n.rel)) reference(n.href,true);
    if (n.tag === 'img' && (!n.src || (url.startsWith(shop.url) && !n.alt))) errors.push('imagen sin src o alt');
  }
  for (const n of [...meta('og:image'), ...meta('twitter:image')]) reference(n.content,true);
  let self = false, offer = false;
  const schemas = all('script').filter(n => n.type === 'application/ld+json');
  for (const script of schemas) {
    try {
      const schema = JSON.parse(text(script.node), (key, value) => {
        if (typeof value === 'string' && ['url','item','@id','image','logo'].includes(key)) {
          reference(key === "@id" ? value.split("#")[0] : value, ['image','logo'].includes(key) || /\.(svg|png|webp|jpg)$/.test(value));
          if (key === 'url' && value === url) self = true;
        }
        if (value?.['@type'] === 'WebPage' && value.url !== url) errors.push('WebPage.url');
        if (value?.['@type'] === 'BreadcrumbList' && value.itemListElement?.at(-1)?.item !== url)
          errors.push('BreadcrumbList incorrecto');
        if (value?.['@type'] === 'Offer' && value.url?.split('#')[0] !== url)
          errors.push('Offer.url');
        if (value?.['@type'] === 'Offer' && value.price === 14999 && value.priceCurrency === 'ARS') offer = true;
        return value;
      });
      if (!schema?.['@context'] || !(schema['@type'] || schema['@graph'])) errors.push('JSON-LD sin tipo/contexto');
    } catch { errors.push('JSON-LD inválido'); }
  }
  if (!self) errors.push('JSON-LD sin URL propia');
  if (url.startsWith(shop.url) && (!offer || !html.includes('$14.999 ARS/mes'))) errors.push('precio Comercio');
  return { url, title, description, canonical: canonical.map(n => n.href), robots, header, h1, size,
    errors, ids, assets, links };
}

export function crossCheck(rows) {
  const byUrl = new Map(rows.map(r => [r.url,r]));
  for (const row of rows) {
    for (const key of ['title','description']) {
      if (row[key] && rows.some(r => r !== row && r[key] === row[key])) row.errors.push(key + ' duplicado');
    }
    for (const link of row.links || []) {
      const [dest, hash] = link.split('#');
      const target = byUrl.get(dest);
      if (!target || (hash && !target.ids?.includes(hash))) row.errors.push('enlace roto ' + link);
    }
  }
}
