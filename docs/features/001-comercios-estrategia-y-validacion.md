# Tiendubi Comercio · Estrategia, validación y publicación

Revisión del 23 de diciembre de 2026. Trabajo local sin publicación, solicitudes de indexación ni cambios en OrdenApp. La ruta pública de referencia es [tiendubi.com/comercios](https://tiendubi.com/comercios). Para revisar la implementación, abrir [/comercios en desarrollo](http://127.0.0.1:4200/comercios).

## Qué busca el comerciante

La revisión cualitativa de páginas argentinas de [punto de venta para kioscos](https://www.totalstock.com.ar/sistema-para-kioscos/) y [gestión para distribuidoras](https://www.whelp.com.ar/sistema-para-distribuidora-de-agua-y-gaseosas) muestra dos recorridos distintos. En el mostrador importan la rapidez de cobro, el stock y el cierre de caja. En distribución importan el pedido, la entrega, la mercadería y la cobranza por cliente. Estas páginas ayudan a detectar preguntas. Las prestaciones de Tiendubi se contrastaron por separado con OrdenApp. No se estimaron volúmenes ni posiciones.

| Intención | Respuesta en la página | Acción medible |
|---|---|---|
| Comparar software de gestión comercial online en Argentina | H1, precio mensual en pesos, prueba, límites y proveedor real | Abrir prueba o consultar por Business |
| Resolver ventas y stock de un pequeño comercio | Capturas de punto de venta, existencias, listas y caja | Ampliar la captura o reproducir la demo |
| Evaluar software para distribuidoras de bebidas y mayoristas | Pedido móvil, lista por cliente, despacho, cobro parcial y saldo de envases | Pedir demo de distribución |
| Entender rentabilidad y cuentas corrientes | Ejemplo de venta a crédito que separa venta, caja y margen bruto | Consultar antes de contratar |
| Ver si sirve para un rubro o si permite dejar Excel | Nueve casos de uso, límites de importación, lectores, soporte y ARCA | Hablar con el equipo por WhatsApp |

El contenido se concentra en una URL. La portada enlaza a Comercio y el pie vuelve a las soluciones y a Ventas online. La galería y las preguntas están en el HTML inicial. No se crearon páginas por palabra clave. La vista pública de precios mediante QR es de consulta. Para cobrar online o tomar reservas se ofrece un enlace independiente.

## Alcance comprobado

- [Comercio](https://ordenapp.ar/comercios), [ventas](https://ordenapp.ar/comercios/sistema-de-ventas) y [stock](https://ordenapp.ar/comercios/control-de-stock) respaldan el plan mensual de $9.999 ARS, siete días sin tarjeta ni cobro automático, precios, caja, soporte y disponibilidad web. La carga automática de Excel está pendiente. Reconfirmar condiciones antes de cada publicación.
- [Distribuidoras](https://ordenapp.ar/comercios/distribuidora) documenta pedidos, productos por código, sucursales, cuentas, envases y facturación electrónica para cuentas habilitadas según plan y configuración fiscal. Se requiere conexión. No se promete trabajo offline, compatibilidad universal con lectores ni emisión fiscal en el Plan Base.
- [Kioscos](https://ordenapp.ar/comercios/kioscos) y [ferreterías](https://ordenapp.ar/comercios/ferreterias) orientan los casos de mostrador. En ropa, dietética y vinotecas se propone identificar cada presentación mediante códigos separados. No se anuncian matrices de variantes, integración con balanzas o trazabilidad por lote.
- Se verificó el [contacto comercial](https://ordenapp.ar/contacto-comercial.json) +54 9 351 773-4881. Seis destinos únicos del HTML final respondieron HTTP 200 siguiendo redirecciones, incluidos registro e ingreso con `mode=commerce` y cuatro enlaces de WhatsApp. No se enviaron mensajes ni se crearon cuentas o transacciones.

## Arquitectura y medición

Angular carga el componente bajo demanda y prerenderiza la ruta exacta antes de resolver perfiles por slug. La regla de Netlify entrega el HTML propio de Comercio. La aplicación de gestión continúa en OrdenApp. En `capturar-front/src/app/features/landing/` se encuentran las piezas para otras landings.

- `commerce.config.ts` centraliza URLs de ingreso, registro, WhatsApp, canonical y precio. Los textos de prueba y condiciones deben revisarse junto con el proveedor.
- `landing-seo.ts` aplica metadatos sociales, canonical y JSON-LD y limpia la página al salir. El marcado describe una página con una aplicación web de OrdenApp y una oferta mensual, sin reseñas ni puntuaciones.
- `landing-faq.component.ts` presenta preguntas accesibles con controles nativos. `landing-action.directive.ts` emite el evento local `tiendubi:landing-click` al activar un enlace o botón instrumentado.
- El campo `detail` contiene únicamente `product` (comercios), `action` (trial, login, demo, contact o video) y `placement` (header, hero, plan, business, distribution, excel o closing). Para probarlo en consola, ejecutar `document.addEventListener('tiendubi:landing-click', e => console.log(e.detail))`. La acción demo mide intención de abrir WhatsApp. Una conversación, una prueba iniciada o una venta requieren confirmación posterior.
- El frontend inspeccionado carece de proveedor de analítica y gestor de consentimiento. Los eventos no se persisten ni envían. Para obtener informes, conectar un único listener al proveedor aprobado bajo consentimiento, sin URLs completas, texto del mensaje ni identificadores. Comparar clics de prueba y demo por ubicación sobre sesiones con consentimiento.

## Validación local

Desde `capturar-front`, ejecutar `npm.cmd run build` y `npm.cmd test -- --watch=false --browsers=ChromeHeadless --progress=false`. En Windows se utilizó Edge mediante `CHROME_BIN`. Resultado de producción con tres rutas prerenderizadas y 12 de 12 pruebas aprobadas.

| Verificación | Resultado |
|---|---|
| HTML de producción | Un H1, título y descripción propios, canonical https://tiendubi.com/comercios, imagen social JPEG de 1200 × 630, Open Graph, Twitter y JSON-LD legible con oferta ARS 9999. Sin validación externa de resultados enriquecidos. |
| Navegación | Portada local, anclas con destinos, menú móvil, ampliación y cierre de captura y apertura de FAQ en Edge. Sin desborde horizontal en los dos tamaños medidos. |
| Compatibilidad | El registro público informó disponible el nombre comercios. El frontend lo reserva. Se probaron perfiles, incluyendo comercio en singular, rutas de ítems y eventos, registro reservado y navegación a /ventas-online#planes. Backend sin cambios. |
| Accesibilidad | axe-core 4 en los dos tamaños, reglas WCAG A/AA hasta 2.2, 25 reglas aprobadas y cero infracciones detectadas en cada vista. Queda revisión humana con lector de pantalla, zoom, subtítulos y teclado completo. |
| Indexación | Sitemap incluye las tres páginas y robots.txt permite Comercio. Producción conserva index,follow. Se probó el script de previews en una copia temporal y generó X-Robots-Tag con noindex, nofollow, noarchive. No se verificaron cabeceras remotas de Netlify. |

### Rendimiento observado

Una corrida por tamaño sobre el build servido por HTTP local en Edge headless con perfil temporal, caché desactivada, escala 1, sin limitación de red ni CPU, web-vitals 5 y entradas de puntero mediante el protocolo de depuración del navegador. Se esperaron 3,8 segundos antes de interactuar. Se abrió y cerró el menú en móvil, se amplió una captura, se cerró y se abrió una pregunta en ambas vistas. Se tomaron los últimos valores observados antes de ejecutar axe.

| Vista | LCP | CLS | INP |
|---|---:|---:|---:|
| 390 × 844 | 556 ms | 0 | 32 ms |
| 1440 × 900 | 220 ms | 0 | 48 ms |

Los valores locales están por debajo de 2500 ms, 0,1 y 200 ms en esas ejecuciones. No acreditan experiencia de campo ni percentil 75. Repetir en dispositivos físicos con red móvil y revisar datos de usuarios reales cuando existan. Las capturas de celular y tablet pasaron de 482.091 a 77.214 bytes combinados en WebP. Se difiere la galería y el video usa preload none.

## Próximas páginas por prioridad

1. **Distribuidoras de bebidas.** Mostrar un pedido desde el celular hasta el cobro parcial con devolución de cajones. Incluir pantallas y condiciones verificadas de la operación. Medir demos específicas.
2. **Mayoristas.** Comparar dos listas reales sobre el mismo costo, excepciones y crédito a clientes. Incluir un ejercicio de recargo frente a margen. Separar la intención de la logística de bebidas.
3. **Caja y stock para kioscos.** Documentar un turno con pagos mixtos, faltantes y reposición. Validar lectores antes de recomendar equipos.

Priorizar según consultas reales y demos. Publicar solo si hay ejemplos y material propios. Verificar nombres de perfiles antes de reservar cualquier nueva ruta.

## Revisión, publicación y migración

1. Instalar dependencias con `npm.cmd ci`. Revisar localmente con `npm.cmd start`. Repetir pruebas y build. Confirmar precio, soporte, destinos y permisos de uso de las capturas y el video. Comprobar otra vez el slug antes del despliegue porque la reserva solo opera en el formulario.
2. Con autorización, generar una vista previa de Netlify. Los contextos deploy-preview y branch-deploy ejecutan `scripts/noindex-preview.mjs` tras el build. Verificar por HTTP que la respuesta final incluya la cabecera de exclusión, también con barra final. Para otro staging aplicar la misma protección o restringir acceso. Comprobar navegación, anclas, recursos locales y comportamiento de enlaces externos.
3. Tras aprobación humana, publicar el build de producción de Netlify desde `capturar-front` con salida `dist/capturar-front/browser`. Verificar HTTP 200 en Comercio sin salto a OrdenApp, ausencia de noindex en la URL pública, canonical, sitemap, perfiles y Ventas online. Conservar el despliegue anterior como retorno. No se solicitó indexación.
4. Cuando exista un sistema Tiendubi habilitado, validar primero la autenticación y titularidad de cuentas. Actualizar configuración, pruebas, avisos de proveedor, imágenes, precio y esquema en conjunto. Mantener la URL pública estable. Cualquier migración de datos o redirección permanente requiere un proyecto y aprobación independientes.
