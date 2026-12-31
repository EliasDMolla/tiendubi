import { seoUrlProvider } from './seo-url-serializer';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { routes } from './app.routes';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [seoUrlProvider,provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('shows the five products and identifies external links', async () => {
    const harness = await RouterTestingHarness.create('/');
    const links = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLAnchorElement>('nav a'));
    expect(links.map(link => link.getAttribute('href'))).toEqual([
      '/comercios/', 'https://ordenapp.ar/finanzas',
      'https://ordenapp.ar/inmobiliaria', '/ventas-online/', '/soluciones/empresas/'
    ]);
    for (const link of links) {
      if (link.pathname === '/comercios/') {
        expect(link.textContent).toContain('Probá Comercio gratis por 7 días');
      } else {
        expect(link.textContent).toContain(link.host === location.host ? 'Tiendubi' : 'OrdenApp');
      }
    }
  });

  it('keeps old pricing links and switches canonical URLs', async () => {
    const harness = await RouterTestingHarness.create('/?ref=test#planes');
    expect(TestBed.inject(Router).url).toBe('/ventas-online?ref=test#planes');
    expect(harness.routeNativeElement!.querySelector('#planes')).toBeTruthy();
    const canonical = () => document.querySelector('link[rel="canonical"]')?.getAttribute('href');
    expect(canonical()).toBe('https://tiendubi.com/ventas-online/');
    await harness.navigateByUrl('/');
    expect(canonical()).toBe('https://tiendubi.com/');
  });

  for (const path of ['comercio', 'finanzas', 'inmobiliaria', 'empresas', 'comercios/item/42', 'ventas-online/item/42', 'marca/evento/42']) {
    it('preserves public navigation for /' + path, async () => {
      await RouterTestingHarness.create('/' + path);
      const router = TestBed.inject(Router);
      expect(router.routerState.snapshot.root.firstChild?.firstChild?.params['slug']).toBe(path.split('/')[0]);
    });
  }

  it('closes the Commerce menu without cancelling native section navigation', async () => {
    const harness = await RouterTestingHarness.create('/comercios/');
    const page = harness.routeNativeElement!;
    const nav = page.querySelector('nav')!;
    const menu = page.querySelector<HTMLButtonElement>('.menu')!;
    for (const id of ['funcionalidades', 'capturas', 'rubros', 'precio', 'contacto']) {
      menu.click();
      harness.detectChanges();
      expect(nav.classList.contains('open')).toBeTrue();
      const link = nav.querySelector<HTMLAnchorElement>(`a[href="/comercios/#${id}"]`)!;
      expect(page.querySelector(link.hash)).toBeTruthy();
      // Inspect the result of Angular's handlers before stopping the browser in Karma.
      const inspect = jasmine.createSpy().and.callFake((e: Event) => {
        expect(e.defaultPrevented).toBeFalse();
        e.preventDefault();
      });
      page.addEventListener('click', inspect, { once: true });
      link.click();
      harness.detectChanges();
      expect(inspect).toHaveBeenCalled();
      expect(nav.classList.contains('open')).toBeFalse();
    }
  });

  it('opens Commerce locally with plans, gallery and trial', async () => {
    const harness = await RouterTestingHarness.create('/comercios/');
    const page = harness.routeNativeElement!;
    expect(page.querySelector('main > .hero + #precio')).toBeTruthy();
    expect(page.querySelectorAll('h1').length).toBe(1);
    expect(page.querySelectorAll('#rubros h3').length).toBe(10);
    expect(page.querySelectorAll('details').length).toBeGreaterThan(10);
    const schema = document.querySelector('script[type="application/ld+json"]');
    expect(JSON.parse(schema!.textContent!).mainEntity.offers.price).toBe(14999);
    const events: unknown[] = [];
    page.addEventListener('tiendubi:landing-click', e => events.push((e as CustomEvent).detail));
    const demo = page.querySelector<HTMLAnchorElement>('.hero a[href^="https://wa.me/"]')!;
    demo.addEventListener('click', e => e.preventDefault());
    demo.click();
    expect(events).toEqual([jasmine.objectContaining({ product: 'comercios', action: 'demo', placement: 'hero', channel: 'whatsapp' })]);
    expect(page.querySelectorAll('#capturas button').length).toBe(6);
    expect(page.querySelector('a[href*="register?mode=commerce"]')).toBeTruthy();
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://tiendubi.com/comercios/');
    await harness.navigateByUrl('/auth?view=register&publicSlug=comercios');
    expect(schema!.isConnected).toBeFalse();
    expect(harness.routeDebugElement!.componentInstance.publicSlugAvailable).toBeFalse();
  });

  it('links the Commerce pages and switches their SEO and calls to action', async () => {
    const harness = await RouterTestingHarness.create('/comercios/');
    const paths = Array.from(harness.routeNativeElement!.querySelectorAll('#rubros a.sector-link, #funcionalidades a.sector-link'), a => a.getAttribute('href')!);
    expect(new Set(paths).size).toBe(15);
    const titles = new Set<string>();
    for (const path of paths) {
      await harness.navigateByUrl(path);
      const page = harness.routeNativeElement!;
      const url = 'https://tiendubi.com' + path;
      titles.add(document.title);
      const events: unknown[] = [];
      page.addEventListener('tiendubi:landing-click', e => events.push((e as CustomEvent).detail));
      const trial = page.querySelector<HTMLAnchorElement>('.hero a[href*="register"]')!;
      trial.addEventListener('click', e => e.preventDefault());
      trial.click();
      const dimension = page.hasAttribute('data-sector') ? 'sector' : 'feature';
      expect(events).toEqual([jasmine.objectContaining({
        action: 'trial', destination: 'ordenapp.ar', [dimension]: path.split('/').filter(Boolean).pop()
      })]);
      expect(page.querySelectorAll('h1').length).toBe(1);
      expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(url);
      expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(url);
      const graph = JSON.parse(document.querySelector('script[data-tiendubi-schema]')!.textContent!)['@graph'];
      expect(graph[1].itemListElement[2].item).toBe(url);
      expect(page.querySelector('a[href="https://ordenapp.ar/admin/auth/register?mode=commerce"]')).toBeTruthy();
      const demo = page.querySelector<HTMLAnchorElement>('.hero a[href^="https://wa.me/"]')!;
      expect(new URL(demo.href).searchParams.get('text')).toContain(page.querySelector('[aria-current]')!.textContent!.toLowerCase());
    }
    expect(titles.size).toBe(15);
  });

  it('renders the custom development service and changes the example stage', async () => {
    const harness = await RouterTestingHarness.create('/soluciones/empresas/');
    const page = harness.routeNativeElement!;
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://tiendubi.com/soluciones/empresas/');
    expect(page.querySelectorAll('h1').length).toBe(1);
    expect(page.querySelectorAll('#preguntas details').length).toBe(8);
    page.querySelectorAll<HTMLButtonElement>('.stages button')[2].click();
    harness.detectChanges();
    expect(page.querySelector('.task')?.textContent).toContain('Logística');
    expect(page.querySelector('form')?.checkValidity()).toBeFalse();
    const proposal = page.querySelector<HTMLAnchorElement>('header .primary')!;
    page.addEventListener('click', event => {
      expect(event.defaultPrevented).toBeFalse();
      event.preventDefault();
    }, { once: true });
    proposal.click();
  });

  it('reserves the sales page during registration', async () => {
    const harness = await RouterTestingHarness.create('/auth?view=register&publicSlug=ventas-online');
    expect(harness.routeDebugElement!.componentInstance.publicSlugAvailable).toBeFalse();
  });

  it('applies multiproduct SEO and structured data to the home page', async () => {
    const harness = await RouterTestingHarness.create('/');
    const page = harness.routeNativeElement!;

    expect(page.querySelectorAll('h1').length).toBe(1);
    expect(page.querySelector('h1')!.textContent).toContain(
      'Sistemas de gestión y soluciones digitales'
    );

    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'Soluciones para gestionar comercios'
    );
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://tiendubi.com/'
    );

    const schema = document.querySelector('script[type="application/ld+json"]');
    const graph = JSON.parse(schema!.textContent!)['@graph'] as Array<{
      '@type'?: string;
      name?: string;
      itemListElement?: unknown[];
    }>;
    const organization = graph.find((node) => node['@type'] === 'Organization');
    const itemList = graph.find((node) => node['@type'] === 'ItemList');

    expect(organization?.name).toBe('Tiendubi');
    expect(itemList).toBeTruthy();
    expect(itemList!.itemListElement?.length).toBe(5);
  });

});
