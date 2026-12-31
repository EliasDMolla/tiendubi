import { setTimeout as wait } from 'node:timers/promises';
import { origin } from '../src/app/features/landing/seo-pages.ts';

export async function get(url, request = fetch) {
  const chain = [], warnings = [];
  let error;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      if (new URL(url).origin !== origin && new URL(url).origin !== 'https://www.tiendubi.com')
        return {chain, warnings, error: 'Destino externo ' + url};
      if (chain.some(r => r.url === url) || chain.length >= 6)
        return {chain, warnings, error: 'Bucle o exceso de redirecciones'};
      const res = await request(url, {redirect:'manual', signal:AbortSignal.timeout(12000)});
      const body = await res.text();
      if ([408,429].includes(res.status) || res.status >= 500) throw Error('HTTP ' + res.status);
      chain.push({url, status:res.status});
      if (res.status >= 300 && res.status < 400 && res.headers.has('location')) {
        url = new URL(res.headers.get('location'), url).href;
        attempt = -1;
        continue;
      }
      return {chain, warnings, body, header:res.headers.get('x-robots-tag') || ''};
    } catch (e) {
      error = url + ' ' + (e.cause?.code || e.message);
      warnings.push(error);
      if (attempt < 2) await wait(500 * 2 ** attempt);
    }
  }
  return {chain, warnings, transient:error};
}

export function direct(result) {
  if (result.transient) return [];
  return result.error ? [result.error] :
    result.chain.length === 1 && result.chain[0].status === 200 ? [] :
      ['Se esperaba HTTP 200 directo: ' + JSON.stringify(result.chain)];
}
