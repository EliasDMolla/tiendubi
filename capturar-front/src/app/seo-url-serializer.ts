import { DefaultUrlSerializer, UrlSerializer } from '@angular/router';
import { seoPages } from './features/landing/seo-pages';

// A trailing empty segment otherwise reaches the wildcard on navigateByUrl.
class SeoUrlSerializer extends DefaultUrlSerializer {
  override parse(url: string) {
    const path = url.split(/[?#]/, 1)[0];
    const page = seoPages.find(p => p.path === path);
    return super.parse(page ? '/' + page.route + url.slice(path.length) : url);
  }
}

export const seoUrlProvider = { provide: UrlSerializer, useClass: SeoUrlSerializer };
