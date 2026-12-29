# Tiendubi Comercio · Implementación de la expansión SEO

## Alcance e indexación

La auditoría de las rutas y del sitemap encontró cuatro páginas por rubro y ninguna dedicada a estas seis funciones. Las nuevas páginas comparten el diseño sectorial. Cada una tiene un ejemplo con importes ilustrativos, preguntas, capturas del producto, enlaces relacionados, prueba gratuita y solicitud de demo.

Después del despliegue, actualizar el sitemap en Search Console y solicitar indexación de estas URL. Empezar por bazares por la visibilidad indicada en la especificación.

- https://tiendubi.com/comercios/bazares
- https://tiendubi.com/comercios/pet-shops
- https://tiendubi.com/comercios/tiendas-de-ropa
- https://tiendubi.com/comercios/dieteticas
- https://tiendubi.com/comercios/vinotecas
- https://tiendubi.com/comercios/punto-de-venta
- https://tiendubi.com/comercios/control-de-stock
- https://tiendubi.com/comercios/control-de-caja
- https://tiendubi.com/comercios/cuentas-corrientes
- https://tiendubi.com/comercios/listas-de-precios
- https://tiendubi.com/comercios/gestion-de-pedidos

Volver a inspeccionar /comercios y /comercios/ferreterias con y sin barra final. Comparar la canonical elegida por Google con la declarada sin barra. También se actualizaron /comercios/distribuidoras, /comercios/mayoristas y /comercios/kioscos. La portada conserva su enlace a Comercio y ahora captura el origen de la visita.

## Cambios comerciales y técnicos

- La marca visible y los datos estructurados identifican a Tiendubi Comercio. El aviso de acceso explica la cuenta independiente en OrdenApp. Se mantienen login y registro con mode=commerce.
- Se conservan el H1 principal y la sección de precios inmediatamente después de la presentación. El Plan Base cuesta $14.999 ARS por mes con siete días de prueba sin tarjeta ni cobro automático. Se corrigió la prueba que esperaba $9.999.
- Se conectaron las tarjetas de rubros sin destino y las funciones con sus páginas. Cada función devuelve enlaces a rubros pertinentes. Se mantienen los accesos a Empresas y Ventas Online.
- Las páginas usan el prerender de Angular, canonical sin barra, Open Graph, Twitter Cards, breadcrumbs y oferta en ARS. Se ampliaron el sitemap, _redirects y ambas configuraciones de Netlify. Robots permite el rastreo de Comercio.
- Hay una sección condicional para testimonios reales, vacía y sin contenido visible hasta contar con autorización. Se mantienen soporte, consulta por WhatsApp y la explicación de qué datos expone el catálogo público.

## Verificación de producto

Se revisaron en el repositorio local de OrdenApp los controladores Products, Stock, StockTransfer, Sales, Cash, CommercialPriceLists, CommerceAccounts, Orders y CommerceReports, junto con las pantallas de comercio de admin-front. Los ejemplos se basan en productos por código, movimientos por sucursal, listas, ventas, cobros, cierres y pedidos. Talles, cosechas y paquetes se representan como productos separados. Las capturas son las disponibles en el proyecto, sin modificaciones.

Se encontró exportación de reportes XLSX. No se encontró importación de productos en la interfaz ni en los endpoints de productos, ni validación de archivos, actualización masiva o habilitación por plan para ese flujo. La página explica la carga individual. No se modificaron backend, autenticación ni planes.

## Analítica

Los eventos locales tiendubi:landing-view y tiendubi:landing-click incluyen path, originPath, sector o feature cuando corresponde, source, utm y device. La atribución se guarda en sessionStorage de la pestaña. Los clics incluyen action, placement y destination. trial mide la salida hacia el registro, demo identifica la solicitud y plans identifica los accesos a planes. El canal whatsapp permite contar los clics a wa.me sin duplicar una demo.

No se encontró un consumidor de estos eventos que los envíe a un proveedor. Para obtener informes históricos, conectar el consumidor autorizado según el consentimiento. OrdenApp debe confirmar desde su dominio el inicio real del formulario y el alta efectiva antes de atribuir registros. No se agregaron parámetros a sus URL ni se enviaron datos entre dominios.

## Validación local

- Build de producción exitoso con 19 rutas estáticas. Las 16 pruebas Angular pasaron en Edge headless.
- Desde capturar-front, ejecutar npm run build y luego node scripts/verify-commerce.mjs para repetir el control de HTML, metadatos, oferta, imágenes, rutas y enlaces. Se verificaron 16 páginas de Comercio y 19 entradas del sitemap.
- Chromium a 375 y 1440 px sobre el build local. Se probaron las 16 páginas y dos variantes con barra final. Se comprobaron ancho, canonical, destinos de acceso y registro, vista única, clics de prueba, demo y planes, y atribución UTM desde la portada. Se inspeccionó visualmente Bazares en ambos tamaños. No se enviaron mensajes ni se crearon cuentas.
- Pendiente tras publicar comprobar respuestas HTTP y variantes de Netlify en producción, navegación externa real, cobertura en Search Console y evolución de LCP, INP y CLS con tráfico real. Las pruebas locales no acreditan resultados de campo.
