# SEO de Tiendubi · 30 de diciembre de 2026

## Diagnóstico y alcance

Los GET iniciales contra Netlify confirmaron que 18 de las 19 entradas del sitemap daban 301 a la misma ruta con barra. Las 18 respuestas finales daban 200 pero su canonical volvía a apuntar a la versión que redirigía. La home daba 200 y era autorreferencial. Había enlaces internos y datos estructurados sin barra. La comprobación anterior leía archivos desde disco y sólo auditaba Comercio, por lo que no detectaba el salto HTTP.

[Registro inicial de 40 GET y sus cadenas](007-antes.json). Cada fila registra URL, pares URL y estado en orden, inclusión en el sitemap, canonical, meta robots, X-Robots-Tag, título, H1 y longitud del texto HTML sin scripts ni estilos como indicio de prerenderizado. Las 19 páginas devolvieron H1 y texto sin ejecutar JS. Ninguna indicó noindex. Se consultaron además robots.txt, www y /landing.

| Rutas bajo https://tiendubi.com | Publicación actual | Build local |
|---|---|---|
| / | 200, canonical correcto, enlaces sin barra | Enlaces corregidos |
| /ventas-online/, /comercios/, /soluciones/empresas/ | 200 con canonical sin barra | Autorreferenciales |
| /comercios/ seguido de distribuidoras/, mayoristas/, kioscos/, ferreterias/, bazares/, pet-shops/, tiendas-de-ropa/, dieteticas/ | 200 con canonical sin barra | Autorreferenciales |
| /comercios/ seguido de vinotecas/, punto-de-venta/, control-de-stock/, cuentas-corrientes/ | Los cuatro casos adicionales también dan 200 con canonical sin barra | Autorreferenciales |
| /comercios/ seguido de control-de-caja/, listas-de-precios/, gestion-de-pedidos/ | 200 con canonical sin barra | Autorreferenciales |
| /landing | 302 → 301 → 200 | Regla 301 a /ventas-online/ |
| https://www.tiendubi.com/ | 301 → 200 | Se conserva la regla de dominio |

GET sin sesión a /panel, /panel/, /auth, /auth/verify-email, /reset-password y /mercadopago/callback devolvieron 200 y X-Robots-Tag noindex, nofollow, noarchive. Se mantienen robots.txt y _headers. Las tiendas /:slug, artículos /:slug/item/:itemId y eventos /:slug/evento/:eventId usan el cliente y quedan fuera del sitemap comercial. Se conservan los alias market-events y market-photo. La prueba /comercios/seo-check-inexistente/ recibió el shell vacío con 200. Es una advertencia pendiente porque el comodín del router puede llevar a la home tras ejecutar JS. El auditor HTTP comprueba el HTML recibido, sin ejecutar JS.

## Cambios por archivo

* En capturar-front/src/app/features/landing, seo-pages.ts absorbe sector-paths.ts y reúne las rutas y los textos antes distribuidos entre brand.config.ts, commerce.component.ts, enterprise.component.ts, pages/landing-page/landing-page.component.ts y sectors.config.ts. commerce.config.ts, sector.component.ts y landing-seo.ts usan las URLs del registro. Se ajustaron las plantillas de home, commerce, sector, enterprise y landing-page, incluidos fragmentos. Los enlaces públicos desde home usan href porque RouterLink quitaba la barra. Esto implica navegación de documento al abrir esas soluciones.
* app.routes.ts y app.routes.server.ts comparten las rutas del registro. app.config.ts instala seo-url-serializer.ts para interpretar la barra final en la navegación Angular de las páginas registradas. app.spec.ts prueba los enlaces y sus metadatos.
* Ambos netlify.toml ejecutan el build verificado con Node 24. public/_redirects concentra www, el alias histórico, el proxy enterprise-leads y el fallback index.csr.html. Los directorios prerenderizados se sirven como archivos estáticos sin reglas de barra añadidas. Los contextos de preview y rama agregan noindex después de validar el build.
* public/sitemap.xml se genera con scripts/generate-sitemap.mjs sin lastmod. scripts/seo.mjs comparte validaciones de HTML, enlaces, sitemap y robots. verify-commerce.mjs comprueba el build, seo.test.mjs cubre regresiones y seo-http.mjs y verify-seo-production.mjs comprueban HTTP. package.json y package-lock.json declaran parse5, ya usado por Angular. .gitignore excluye el informe temporal.

## Pruebas y límites

Desde capturar-front con Node 24 se ejecutaron npm run seo:generate, npm run build:verified, npm run test:ci y npm run seo:local. Angular generó 19 páginas y se verificaron las 19. Se compararon títulos y texto H1 con los GET iniciales, con 19 coincidencias. Pasaron 16 pruebas Angular con Edge headless mediante CHROME_BIN y 14 pruebas SEO. Una prueba simula 301 seguido de 200 para /comercios y exige que el auditor lo rechace. También se verificó el noindex de preview en una copia temporal de _headers.

El auditor de producción con respuestas simuladas del build obtuvo 19/19 y rechazó un SHA anterior antes de auditar. La ejecución real de npm run seo:production contra la publicación anterior terminó con código 1. La unión de las 19 URLs publicadas y las 19 esperadas tiene 37 URLs distintas. Hubo 353 incidencias por campo y enlace, una advertencia por el shell y cero fallos transitorios pendientes. Incluso la home enlazaba variantes incorrectas. El detalle se guarda en capturar-front/seo-report.json y se sobrescribe en cada ejecución. Los GET usan cuatro trabajadores, timeout de 12 segundos y hasta dos reintentos por salto. El código 2 señala una auditoría incompleta por red sin errores críticos confirmados.

## Despliegue y prevención

Netlify bloquea el build si falla la compilación o la auditoría local con sus regresiones. .github/workflows/seo.yml corre además las pruebas Angular en GitHub. Para exigirlas antes de integrar en main hay que marcar frontend como obligatorio en la protección de rama. Un push directo podría activar Netlify en paralelo. No se modificó la configuración remota.

Tras un push a main el workflow espera el SHA en /seo-version.txt, generado desde COMMIT_REF. También permite ejecución manual y diaria. El auditor contrasta EXPECTED_SHA al principio y al final y el workflow conserva el JSON. La automatización remota y la publicación corregida no se han ejecutado. Tras desplegar, comprobar el artefacto y exigir 19/19, cero errores y ninguna consulta incompleta. Para repetir manualmente desde el commit publicado en PowerShell usar `$env:EXPECTED_SHA = git rev-parse HEAD` y `npm.cmd run seo:production`. Confirmar especialmente el salto único de /landing, la normalización de directorios, los enlaces con fragmentos y el noindex de la preview real.

Para agregar un rubro o función, registrar el nombre y la ficha SEO en seo-pages.ts y el contenido en sectors.config.ts. Para otra familia agregar la página a seoPages y asociar su route al componente en app.routes.ts. Usar path para enlaces y url para metadatos. Enlazar la página, ejecutar npm run seo:generate, revisar el XML y ejecutar npm run build:verified y npm run test:ci. Incluir el sitemap actualizado en el cambio. No agregar reescrituras por página.

## Google Search Console después del despliegue

1. En la propiedad de tiendubi.com enviar de nuevo [el sitemap](https://tiendubi.com/sitemap.xml) una vez validada la publicación.
2. Usar la [inspección de URLs](https://support.google.com/webmasters/answer/9012289?hl=es) en las cuatro páginas destacadas con barra, la home y una página de cada familia. Probar la URL publicada y revisar rastreo, HTML y canonical declarado. Comparar el canonical elegido por Google cuando se actualice el índice.
3. [Solicitar un nuevo rastreo](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=es) de las páginas prioritarias. Seguir las versiones con barra en el informe de indexación. Las antiguas sin barra pueden seguir figurando como páginas con redirección. No se garantiza indexación ni plazo.
