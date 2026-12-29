import { trackLandingView } from './landing-attribution';
import { DOCUMENT, Component, OnDestroy, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { LucideIconDirective } from '../../core/icons/lucide-icon.directive';
import { commerce } from './commerce.config';
import { brand, ordenApp, productSolutions } from './brand.config';

@Component({
  selector: 'app-home',
  host: { 'data-product': 'tiendubi' },
  imports: [LucideIconDirective, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnDestroy {
  readonly commerceLogin = commerce.login;
  readonly products = productSolutions;

  readonly whatsappUrl = brand.whatsapp + '?text=' + encodeURIComponent(
    '¡Hola! Estoy interesado en Tiendubi y me gustaría recibir más información.'
  );

  readonly whatsappDisplay = brand.phoneDisplay;

  private readonly meta = inject(Meta);
  private readonly titles = inject(Title);
  private readonly head = inject(DOCUMENT).head;
  private schemaScript: HTMLScriptElement | null = null;

  constructor() {
    this.applySeo();
    trackLandingView();
  }

  ngOnDestroy(): void {
    this.head.querySelector('link[rel="canonical"]')?.remove();
    this.schemaScript?.remove();
    this.schemaScript = null;
  }

  private applySeo(): void {
    const title = brand.homeTitle;
    const description = brand.homeDescription;
    const image = brand.ogImage;
    const imageAlt = 'Tiendubi — sistemas de gestión y soluciones digitales para negocios';

    this.titles.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({
      name: 'robots',
      content: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'
    });

    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: brand.name });
    this.meta.updateTag({ property: 'og:locale', content: brand.locale });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: brand.url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:image:type', content: 'image/png' });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ property: 'og:image:alt', content: imageAlt });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });
    this.meta.updateTag({ name: 'twitter:image:alt', content: imageAlt });

    this.setCanonical(brand.url);
    this.setStructuredData(title, description);
  }

  private setCanonical(url: string): void {
    const link =
      this.head.querySelector('link[rel="canonical"]') ?? this.head.ownerDocument.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', url);
    this.head.appendChild(link);
  }

  private setStructuredData(title: string, description: string): void {
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${brand.url}#organization`,
          name: brand.name,
          url: brand.url,
          logo: { '@type': 'ImageObject', url: brand.logo },
          description,
          areaServed: { '@type': 'Country', name: brand.serviceArea },
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: brand.phone,
            contactType: 'customer service',
            availableLanguage: [brand.language]
          }
        },
        {
          '@type': 'WebSite',
          '@id': `${brand.url}#website`,
          name: brand.name,
          url: brand.url,
          inLanguage: brand.language,
          publisher: { '@id': `${brand.url}#organization` },
          description
        },
        {
          '@type': 'WebPage',
          '@id': `${brand.url}#webpage`,
          name: title,
          url: brand.url,
          inLanguage: brand.language,
          isPartOf: { '@id': `${brand.url}#website` },
          about: { '@id': `${brand.url}#organization` },
          mainEntity: { '@id': `${brand.url}#soluciones` }
        },
        {
          '@type': 'ItemList',
          '@id': `${brand.url}#soluciones`,
          name: 'Soluciones de Tiendubi',
          itemListElement: productSolutions.map((product, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Service',
              name: product.heading,
              url: new URL(product.href, brand.url).href,
              description: product.detail,
              provider:
                product.provider === 'Tiendubi'
                  ? { '@id': `${brand.url}#organization` }
                  : { '@type': 'Organization', name: ordenApp.name, url: ordenApp.url },
              areaServed: { '@type': 'Country', name: brand.serviceArea },
              audience: { '@type': 'Audience', audienceType: product.audience }
            }
          }))
        }
      ]
    };

    const script =
      this.head.querySelector<HTMLScriptElement>('script[data-tiendubi-schema]') ??
      this.head.ownerDocument.createElement('script');
    script.setAttribute('data-tiendubi-schema', '');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema).replace(/</g, '\\u003c');
    this.head.appendChild(script);
    this.schemaScript = script;
  }
}
