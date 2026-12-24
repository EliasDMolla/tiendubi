# Entrega de las landings comerciales

| Ruta | Título SEO |
| --- | --- |
| /comercios/distribuidoras | Software para distribuidoras de bebidas \| Tiendubi |
| /comercios/mayoristas | Software de gestión mayorista y listas de precios \| Tiendubi |
| /comercios/kioscos | Sistema de stock y ventas para kioscos y almacenes \| Tiendubi |
| /comercios/ferreterias | Software para ferreterías \| Stock, costos y ventas \| Tiendubi |

## Implementación

Las rutas parten de `capturar-front`, salvo el archivo de Netlify de la raíz.

- En `src/app/features/landing`, `sector-paths.ts` define los identificadores y nombres. `sectors.config.ts` contiene las propuestas comerciales, ejemplos, preguntas y capturas. `sector.component.ts`, `.html` y `.css` implementan la vista compartida, el SEO, las migas de pan y los enlaces.
- `commerce.component.ts`, `.html` y `.css` enlazan los cuatro rubros y conservan los otros cinco. `commerce.config.ts` comparte las capturas existentes, los destinos de OrdenApp, WhatsApp y el precio. Las cuatro fotos ilustrativas generadas se guardan como `public/comercios-media/<rubro>.webp` a 1200 × 800.
- `src/app/app.routes.ts` y `app.routes.server.ts` declaran rutas concretas. Al sumar rubros, actualizar también `public/sitemap.xml`, `public/_redirects`, ambos archivos `netlify.toml` y `src/app/app.spec.ts`.
- `landing-action.directive.ts` agrega rubro, ruta y destino a los clics de estas páginas. La visita emite `tiendubi:landing-view` con fuente, UTM y dispositivo estimado por ancho de ventana. `tiendubi:landing-click` distingue ingreso, prueba y demo por WhatsApp. Los eventos son locales. No hay envío ni almacenamiento de analítica ni confirmación de registro.

## Verificación local

Se contrastaron las funciones con los módulos de ventas, pedidos, retornables, cuentas, caja, precios, productos, compras y reportes del código local de OrdenApp. Los importes de los ejemplos son ilustrativos. No se modificaron OrdenApp ni el backend.

La compilación de producción prerenderizó siete rutas. Las 15 pruebas de navegación y SEO de `app.spec.ts` pasaron. En Chromium se verificaron las cuatro páginas a 320, 390, 768 y 1440 px sin desborde horizontal, con revisión visual a 390 y 1440 px. Se comprobaron enlaces internos, metadatos, JSON-LD, capturas ampliables, destino de los botones y eventos con UTM.

No se publicó el sitio. Quedan fuera de la verificación local los equipos físicos, la disponibilidad de servicios externos, el envío de mensajes, las altas reales y la indexación en buscadores.
