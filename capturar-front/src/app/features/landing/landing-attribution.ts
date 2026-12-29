import { afterNextRender, ElementRef, inject } from '@angular/core';

interface Attribution {
  originPath: string;
  source: string;
  utm: Record<string, string>;
}

function attribution(path: string): Attribution {
  const key = 'tiendubi.landing';
  const referrer = document.referrer && new URL(document.referrer);
  const external = referrer && referrer.origin !== location.origin;
  const utm = Object.fromEntries([...new URLSearchParams(location.search)]
    .filter(([name]) => /^utm_(source|medium|campaign|term|content)$/.test(name)));
  const current = { originPath: path, source: utm['utm_source'] || (external && referrer.hostname) || 'direct', utm };
  try {
    const saved = sessionStorage.getItem(key);
    if (saved && !Object.keys(utm).length && !external) {
      const previous: Attribution = JSON.parse(saved);
      if (previous.originPath && previous.source && previous.utm) return previous;
    }
    sessionStorage.setItem(key, JSON.stringify(current));
  } catch { /* Storage can be disabled. Keep the links usable. */ }
  return current;
}

export function landingContext(target: HTMLElement) {
  const host = target.closest<HTMLElement>('[data-product]');
  const { product, sector, feature } = host?.dataset ?? {};
  const path = location.pathname.replace(/\/$/, '') || '/';
  return {
    product, sector, feature, path, ...attribution(path),
    device: window.innerWidth <= 680 ? 'mobile' : window.innerWidth <= 1000 ? 'tablet' : 'desktop',
    viewportWidth: window.innerWidth
  };
}

export function trackLandingView() {
  const host = inject(ElementRef<HTMLElement>).nativeElement;
  afterNextRender(() => {
    host.dispatchEvent(new CustomEvent('tiendubi:landing-view', {
      bubbles: true, detail: landingContext(host)
    }));
  });
}
