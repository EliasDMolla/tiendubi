import { seoPages } from './features/landing/seo-pages';
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  ...seoPages.filter(page => page.prerender).map<ServerRoute>(({ route }) => ({
    path: route, renderMode: RenderMode.Prerender
  })),
  { path: '**', renderMode: RenderMode.Client }
];
