# Tiendubi multiproducto · Validación e informe final

Revisión del 23 de diciembre de 2026. Trabajo local sin publicación, sin solicitudes de indexación y sin cambios en OrdenApp. Este informe cierra la implementación definida en `003-seo-multiproducto-y-posicionamiento-de-marca.md`.

## 1. Diagnóstico SEO inicial

Antes de esta tarea, el repositorio ya contenía una versión preliminar del posicionamiento multiproducto (commit `c6e302a`, "Cambio multiapps y seo"). Sobre esa base se detectó lo siguiente:

- La página principal `/` ya presentaba las cinco soluciones, pero los metadatos sociales y la imagen Open Graph seguían describiendo a toda la plataforma como un "link de venta para Instagram y WhatsApp".
- `public/tiendubi-og.svg` (fuente) ya había sido rediseñada como imagen multiproducto, pero `public/tiendubi-og.png` (la imagen realmente servida y referenciada) seguía siendo la imagen anterior de ventas online.
- `/ventas-online` compartía la misma imagen `tiendubi-og.png` que la portada, sin una imagen específica propia.
- La prueba `app.spec.ts` contenía un error de tipado (`toHaveLength` sobre `unknown[] | undefined`) que impedía compilar la suite de pruebas.

## 2. Problemas encontrados

| Problema | Detalle | Estado |
|---|---|---|
| Imagen Open Graph obsoleta | `tiendubi-og.png` seguía con el mensaje "Tu link vende por vos", referenciada desde la portada multiproducto. | Corregido |
| Alt social obsoleto | `og:image:alt` y `twitter:image:alt` en `index.html` decían "Tiendubi, tu link de venta para Instagram y WhatsApp". | Corregido |
| Imagen compartida en `/ventas-online` | La landing de ventas online y la portada usaban la misma imagen, sin distinción. | Corregido |
| Suites de prueba sin compilar | `app.spec.ts` no tipaba por `toHaveLength` sobre un valor opcional. | Corregido |

## 3. Cambios implementados

- **Imagen Open Graph multiproducto.** Se exportó `tiendubi-og.png` (1200 × 630) a partir de la fuente `tiendubi-og.svg` rediseñada, con el mensaje "Sistemas de gestión y soluciones digitales para tu negocio" y la enumeración de soluciones.
- **Imagen específica de ventas online.** Se preservó la imagen histórica de ventas online en `tiendubi-ventas-online-og.png` junto a su fuente `tiendubi-ventas-online-og.svg`, y se apuntó `landing-page.component.ts` a esa imagen.
- **Metadatos sociales de la portada.** Se eliminaron las referencias obsoletas a "link de venta" del `og:image:alt` y `twitter:image:alt` de `index.html`.
- **Corrección de la prueba de SEO.** Se sustituyó `expect(itemList!.itemListElement).toHaveLength(5)` por `expect(itemList!.itemListElement?.length).toBe(5)` en `app.spec.ts`.

## 4. Archivos modificados

- `capturar-front/public/tiendubi-og.png` (imagen multiproducto regenerada).
- `capturar-front/public/tiendubi-og.svg` (fuente multiproducto, ya presente en el trabajo previo).
- `capturar-front/public/tiendubi-ventas-online-og.png` (nueva, imagen específica de ventas online).
- `capturar-front/public/tiendubi-ventas-online-og.svg` (nueva, fuente).
- `capturar-front/src/app/features/landing/pages/landing-page/landing-page.component.ts` (apunta a la imagen específica de ventas online).
- `capturar-front/src/app/app.spec.ts` (corrección de tipado de la prueba de datos estructurados).
- `capturar-front/src/index.html`, `capturar-front/src/app/features/landing/home.component.{ts,html,css}` y `capturar-front/src/app/features/landing/brand.config.ts` (implementación de portada multiproducto del trabajo previo, conservada).

## 5. Metadatos anteriores y nuevos por página

### Página principal `/`

| Elemento | Anterior | Nuevo |
|---|---|---|
| Title | Tiendubi \| Soluciones para negocios y profesionales | Tiendubi \| Sistemas de gestión y ventas online para negocios |
| Meta description | Soluciones para comercio, finanzas, inmobiliaria, ventas online y empresas. | Soluciones para gestionar comercios, controlar ventas y stock, administrar finanzas y alquileres, vender online y digitalizar tu empresa. |
| H1 | — | Sistemas de gestión y soluciones digitales para tu negocio. |
| og:image | tiendubi-og.png (imagen "Tu link vende por vos") | tiendubi-og.png (imagen multiproducto) |
| og:image:alt | Tiendubi, tu link de venta para Instagram y WhatsApp | Tiendubi — sistemas de gestión y soluciones digitales para negocios |
| Canonical | https://tiendubi.com/ | https://tiendubi.com/ (sin cambio) |

### `/ventas-online`

| Elemento | Anterior | Nuevo |
|---|---|---|
| og:image | tiendubi-og.png (compartida) | tiendubi-ventas-online-og.png |
| og:image:alt | Tiendubi, tu link de venta para Instagram y WhatsApp | Tiendubi, tu link de venta para Instagram y WhatsApp (sin cambio) |
| Title | Tiendubi \| Vendé desde un solo link | Tiendubi \| Vendé desde un solo link (sin cambio) |

### `/comercios`

Sin cambios en esta tarea. Conserva la implementación de `002-tiendubi-comercios-landing-seo-conversion.md` y el informe `001-comercios-estrategia-y-validacion.md`.

## 6. Arquitectura SEO resultante

| Ruta | Intención principal | Página local | Proveedor |
|---|---|---|---|
| `/` | Sistemas de gestión para negocios | Sí (prerender) | Tiendubi |
| `/comercios` | Software de gestión comercial | Sí (prerender) | OrdenApp (aplicación) |
| `/ventas-online` | Ventas por Instagram y WhatsApp | Sí (prerender) | Tiendubi |
| `/finanzas` | Gestión financiera | No (enlace externo) | OrdenApp |
| `/inmobiliaria` | Software inmobiliario | No (enlace externo) | OrdenApp |
| `/empresas` | Software a medida | No (enlace externo) | OrdenApp |

Las soluciones de OrdenApp se enlazan de forma transparente desde la portada y el pie, sin redirecciones permanentes. La configuración de marca, soluciones y metadatos queda centralizada en `brand.config.ts` para una futura migración.

## 7. Resultados reales de las validaciones

| Verificación | Resultado |
|---|---|
| Build de producción | `ng build` completado. 3 rutas prerenderizadas (`/`, `/comercios`, `/ventas-online`). Sin errores. |
| Pruebas automatizadas | `ng test` en Edge headless: **14 de 14 SUCCESS**. |
| Imagen Open Graph | `tiendubi-og.png` 1200 × 630 y `tiendubi-ventas-online-og.png` 1200 × 630, ambas verificadas por dimensiones. |
| Datos estructurados | `Organization`, `WebSite`, `WebPage` e `ItemList` en la portada; prueba unitaria valida 5 elementos en el `ItemList`. |
| Canonical | `/` → https://tiendubi.com/, `/ventas-online` → https://tiendubi.com/ventas-online, `/comercios` → https://tiendubi.com/comercios. |
| Sitemap / robots | `sitemap.xml` con las tres URLs públicas; `robots.txt` y `_headers` excluyen panel, auth y flujos privados. |

Nota: las validaciones de enlaces rotos, rendimiento (LCP/CLS/INP), accesibilidad y responsive de la portada multiproducto no se re-ejecutaron en esta revisión; corresponden a una pasada de calidad previa al despliegue.

## 8. Riesgos y tareas pendientes

- Verificar visualmente la imagen Open Graph en un validador social y en Google Search Console antes de considerar la portada lista.
- Confirmar que todas las URLs externas de OrdenApp (`/finanzas`, `/inmobiliaria`, `/empresas`, recursos, privacidad, términos) siguen respondiendo HTTP 200.
- No crear todavía landings propias para finanzas, inmobiliaria ni empresas; mantener los enlaces temporales hasta disponer de contenido genuino.
- Revalidar accesibilidad y rendimiento de la portada con herramientas reales (Lighthouse, axe) antes de publicar.
- Mantener la distinción transparente entre productos propios y productos de OrdenApp al incorporar nuevas páginas.

## 9. Instrucciones para desplegar

1. Instalar dependencias con `npm.cmd ci` dentro de `capturar-front`.
2. Ejecutar `npm.cmd run build` y `npm.cmd test -- --watch=false --browsers=ChromeHeadless --progress=false` (en Windows, definir `CHROME_BIN` hacia Edge).
3. Generar una vista previa de Netlify y verificar por HTTP que las rutas prerenderizadas respondan 200 y que las URLs de preview lleven `X-Robots-Tag: noindex` (script `scripts/noindex-preview.mjs`).
4. Tras aprobación humana, publicar el build de producción con salida `dist/capturar-front/browser`. No se solicita indexación.
5. Verificar HTTP 200 en `/`, `/comercios` y `/ventas-online`, canonical, sitemap y ausencia de noindex en producción.

## 10. URLs para Google Search Console

- https://tiendubi.com/
- https://tiendubi.com/comercios
- https://tiendubi.com/ventas-online

Inspeccionar la URL de portada para confirmar que Google interpreta el `ItemList` de soluciones y la imagen Open Graph multiproducto, y que la página no se lee como un simple "link de venta".
