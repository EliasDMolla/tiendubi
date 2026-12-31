import { canonicalUrl } from './seo-pages';
import { trackLandingView } from './landing-attribution';
import { DestroyRef, DOCUMENT, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface LandingSeo {
  title: string;
  description: string;
  url: string;
  image: { url: string; alt: string; width: number; height: number; type: string };
  schema: Record<string, unknown>;
}

// Call in a landing's injection context. Restore the shell when leaving via the router.
export function useLandingSeo({ title, description, url, image, schema }: LandingSeo): void {
  url = canonicalUrl(url);
  trackLandingView();
  const doc = inject(DOCUMENT);
  const meta = inject(Meta);
  const titles = inject(Title);
  const previousTitle = titles.getTitle();
  titles.setTitle(title);
  const restore: Array<() => void> = [];
  const tags = {
    description, 'og:url': url, 'og:title': title, 'og:description': description,
    'og:image': image.url, 'og:image:alt': image.alt, 'og:image:type': image.type,
    'og:image:width': String(image.width), 'og:image:height': String(image.height),
    'twitter:card': 'summary_large_image', 'twitter:title': title,
    'twitter:description': description, 'twitter:image': image.url, 'twitter:image:alt': image.alt
  };
  for (const [key, content] of Object.entries(tags)) {
    const attr = key.startsWith('og:') ? 'property' : 'name';
    const selector = `${attr}='${key}'`;
    const old = meta.getTag(selector)?.content;
    meta.updateTag({ [attr]: key, content });
    restore.push(() => old === undefined
      ? meta.removeTag(selector)
      : meta.updateTag({ [attr]: key, content: old }));
  }
  const link = doc.head.querySelector('link[rel="canonical"]') ?? doc.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', url);
  doc.head.appendChild(link);
  const script = doc.head.querySelector<HTMLScriptElement>('script[data-tiendubi-schema]') ?? doc.createElement('script');
  script.setAttribute('data-tiendubi-schema', '');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema).replace(/</g, '\\u003c');
  doc.head.appendChild(script);
  inject(DestroyRef).onDestroy(() => {
    link.remove();
    script.remove();
    titles.setTitle(previousTitle);
    restore.forEach(fn => fn());
  });
}
