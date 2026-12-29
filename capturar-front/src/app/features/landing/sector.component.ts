import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { commerce } from './commerce.config';
import { pageNames, featureNames, sectors, Sector } from './sector-paths';
import { pages } from './sectors.config';
import { LandingActionDirective } from './landing-action.directive';
import { LandingFaqComponent } from './landing-faq.component';
import { useLandingSeo } from './landing-seo';

@Component({
  selector: 'app-commerce-sector',
  imports: [LandingActionDirective, LandingFaqComponent],
  host: { 'data-product': 'comercios', '[attr.data-sector]': 'isFeature ? null : id', '[attr.data-feature]': 'isFeature ? id : null' },
  templateUrl: './sector.component.html',
  styleUrls: ['./commerce.component.css', './sector.component.css']
})
export class SectorComponent {
  readonly id = inject(ActivatedRoute).snapshot.data['sector'] as Sector;
  readonly page = pages[this.id];
  readonly links = commerce;
  readonly names = pageNames;
  readonly isFeature = this.id in featureNames;
  readonly related = this.isFeature
    ? sectors.filter(key => !(key in featureNames) && pages[key].related.includes(this.id))
    : [];
  readonly name = pageNames[this.id].toLowerCase();
  readonly heading = this.page.heading ?? 'Sistema de gestión para ' + this.name;
  readonly size = this.page.alt ? { width: 1200, height: 800 } : screenSize(this.page.screens[0][0]);
  readonly photo = '/comercios-media/' + (this.page.alt ? this.id : this.page.screens[0][0]) + '.webp';
  readonly price = '$' + commerce.monthlyPrice.toLocaleString('es-AR') + ' ARS/mes';
  readonly demo = commerce.contact('Me interesa Tiendubi Comercio. Consulta sobre ' + this.name + '. Quiero coordinar una demostración para mi negocio.');
  selected = this.page.screens[0];

  constructor() {
    const url = commerce.url + '/' + this.id;
    const { title, description } = this.page;
    const image = { url: new URL(this.photo, url).href, alt: this.page.alt ?? this.selected[1] + ' en Tiendubi Comercio', ...this.size, type: 'image/webp' };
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
            itemListElement: [['Tiendubi', new URL('/', url).href], ['Comercio', commerce.url], [pageNames[this.id], url]]
              .map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item }))
          },
          {
            '@type': 'WebApplication', '@id': commerce.url + '#app', name: 'Tiendubi Comercio',
            applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
            offers: { '@type': 'Offer', name: 'Plan Base mensual', price: commerce.monthlyPrice, priceCurrency: 'ARS', url }
          }
        ]
      }
    });
  }
}

function screenSize(screen: typeof commerce.screens[number][0]) {
  const [width, height] = {
    'productos': [1898, 912], 'punto-de-venta': [1903, 908],
    'historial-ventas': [1906, 916], 'listas-de-precios': [1903, 916],
    'dashboard': [1899, 912], 'cuenta-publica': [1897, 910]
  }[screen];
  return { width, height };
}
