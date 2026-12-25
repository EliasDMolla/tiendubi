import { sectors } from './features/landing/sector-paths';
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  { path: 'soluciones/empresas', renderMode: RenderMode.Prerender },
  { path: 'comercios', renderMode: RenderMode.Prerender },
  ...sectors.map<ServerRoute>(path => ({ path: 'comercios/' + path, renderMode: RenderMode.Prerender })),
  { path: 'ventas-online', renderMode: RenderMode.Prerender },
  // Las futuras landing SEO públicas deben declararse aquí con RenderMode.Prerender.
  {
    path: '**',
    renderMode: RenderMode.Client
  }
];
