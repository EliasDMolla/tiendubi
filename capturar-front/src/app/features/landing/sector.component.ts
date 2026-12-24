import { afterNextRender, Component, ElementRef, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { commerce } from './commerce.config';
import { sectorNames, sectors, Sector } from './sector-paths';
import { pages } from './sectors.config';
import { LandingActionDirective } from './landing-action.directive';
import { LandingFaqComponent } from './landing-faq.component';
import { useLandingSeo } from './landing-seo';

@Component({
  selector: 'app-commerce-sector',
  imports: [LandingActionDirective, LandingFaqComponent],
  host: { 'data-product': 'comercios', '[attr.data-sector]': 'id' },
  templateUrl: './sector.component.html',
  styleUrls: ['./commerce.component.css', './sector.component.css']
})
export class SectorComponent {
  readonly id = inject(ActivatedRoute).snapshot.data['sector'] as Sector;
  readonly page = pages[this.id];
  readonly links = commerce;
  readonly names = sectorNames;
  readonly related = sectors.filter(key => key !== this.id);
  readonly name = sectorNames[this.id].toLowerCase();
  readonly heading = 'Sistema de gestión para ' + this.name;
  readonly photo = '/comercios-media/' + this.id + '.webp';
  readonly price = '$' + commerce.monthlyPrice.toLocaleString('es-AR') + ' ARS/mes';
  readonly demo = commerce.contact('Me interesa el sistema para ' + this.name + '. Quiero coordinar una demostración para mi negocio.');
  selected = this.page.screens[0];

  constructor() {
    const url = commerce.url + '/' + this.id;
    const { title, description, alt } = this.page;
    const image = { url: new URL(this.photo, url).href, alt, width: 1200, height: 800, type: 'image/webp' };
    useLandingSeo({
      title, description, url, image,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage', name: title, url, description, image: image.url, inLanguage: 'es-AR',
            breadcrumb: { '@id': url + '#ruta' }, mainEntity: { '@id': commerce.url + '#app' }
          },
          {
            '@type': 'BreadcrumbList', '@id': url + '#ruta',
            itemListElement: [['Tiendubi', new URL('/', url).href], ['Comercio', commerce.url], [sectorNames[this.id], url]]
              .map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item }))
          },
          {
            '@type': 'WebApplication', '@id': commerce.url + '#app', name: 'OrdenApp Comercio',
            applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
            offers: { '@type': 'Offer', name: 'Plan Base mensual', price: commerce.monthlyPrice, priceCurrency: 'ARS', url }
          }
        ]
      }
    });
    const host = inject(ElementRef<HTMLElement>).nativeElement;
    afterNextRender(() => {
      const params = new URLSearchParams(location.search);
      const utm = Object.fromEntries([...params.entries()].filter(([key]) => /^utm_(source|medium|campaign|term|content)$/.test(key)));
      host.dispatchEvent(new CustomEvent('tiendubi:landing-view', {
        bubbles: true,
        detail: {
          product: 'comercios', sector: this.id, path: location.pathname, utm,
          source: utm['utm_source'] || (document.referrer && new URL(document.referrer).hostname) || 'direct',
          device: window.innerWidth <= 680 ? 'mobile' : window.innerWidth <= 1000 ? 'tablet' : 'desktop',
          viewportWidth: window.innerWidth
        }
      }));
    });
  }
}
