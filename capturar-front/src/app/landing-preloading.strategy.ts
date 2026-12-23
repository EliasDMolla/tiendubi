import { Injectable } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of } from 'rxjs';

/**
 * Precarga únicamente las landing pages públicas marcadas con `data.preload`.
 * Evita el parpadeo de página en blanco al navegar desde la portada hacia
 * `/comercios` o `/ventas-online`, sin precargar el resto de rutas perezosas.
 */
@Injectable({ providedIn: 'root' })
export class LandingPreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    return route.data?.['preload'] ? load() : of(null);
  }
}
