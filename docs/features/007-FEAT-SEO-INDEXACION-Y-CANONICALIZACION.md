Actuá como un especialista Senior en SEO técnico, Angular 20, prerenderizado, Netlify, arquitectura web, automatización y Google Search Console.

Trabajá sobre el proyecto existente de Tiendubi.

# OBJETIVO

Corregir integralmente los problemas de indexación y canonicalización de Tiendubi, eliminando las inconsistencias entre las URLs declaradas en el sitemap, las etiquetas canonical, los enlaces internos y las URLs realmente servidas en producción.

Implementar además mecanismos automáticos de prevención para evitar que estos problemas vuelvan a aparecer en futuras funcionalidades, páginas SEO o despliegues.

# CONTEXTO DEL PROBLEMA

Google Search Console informa páginas excluidas bajo el motivo "Página con redirección".

Ejemplos:

https://tiendubi.com/comercios
https://tiendubi.com/comercios/distribuidoras
https://tiendubi.com/comercios/cuentas-corrientes
https://tiendubi.com/comercios/control-de-stock
https://tiendubi.com/comercios/control-de-caja
https://tiendubi.com/comercios/dieteticas
https://tiendubi.com/comercios/tiendas-de-ropa
https://tiendubi.com/comercios/bazares
https://tiendubi.com/comercios/ferreterias
https://tiendubi.com/ventas-online

Se detectó que Netlify redirige las URLs sin barra final hacia sus correspondientes versiones con barra final.

Sin embargo, actualmente el sitemap, las etiquetas canonical y otros elementos SEO utilizan URLs sin barra final.

Esto genera señales contradictorias para Google.

Las validaciones existentes comprueban el contenido del build local, pero no necesariamente el comportamiento HTTP del sitio desplegado.

# 1. AUDITORÍA INICIAL OBLIGATORIA

Antes de modificar código:

- Revisar todas las rutas públicas de la aplicación.
- Revisar la configuración Angular y su prerenderizado.
- Revisar ambos archivos netlify.toml si existen.
- Revisar public/_redirects.
- Revisar public/_headers.
- Revisar public/sitemap.xml.
- Revisar public/robots.txt.
- Revisar landing-seo.ts.
- Revisar commerce.config.ts.
- Revisar sector.component.ts.
- Revisar verify-commerce.mjs.
- Identificar todos los generadores de metadatos SEO.
- Identificar las rutas públicas, privadas y dinámicas.
- Revisar los enlaces internos y las URLs estructuradas.
- Revisar las diferencias entre producción y deploy previews.

Consultar las URLs reales de producción mediante solicitudes HTTP GET y registrar:

- URL solicitada.
- Código HTTP inicial.
- Cadena de redirecciones.
- URL final.
- Código HTTP final.
- Canonical declarado.
- Meta robots.
- Cabecera X-Robots-Tag.
- Título.
- Presencia de H1.
- Presencia de contenido prerenderizado.
- Inclusión en sitemap.

No asumir que una ruta funciona correctamente porque carga en el navegador.

Confirmar la causa raíz antes de implementar la solución.

# 2. POLÍTICA CENTRALIZADA DE URLs

Definir una única política de URLs canónicas para todas las páginas públicas indexables de Tiendubi.

En principio, utilizar las versiones con barra final, dado que coinciden con el comportamiento actual de producción:

https://tiendubi.com/
https://tiendubi.com/ventas-online/
https://tiendubi.com/comercios/
https://tiendubi.com/comercios/distribuidoras/
https://tiendubi.com/comercios/control-de-stock/
https://tiendubi.com/soluciones/empresas/

Validar previamente que esta convención es compatible con Netlify y Angular.

Centralizar la construcción de URLs canónicas en una utilidad reutilizable.

Evitar que cada componente construya sus URLs SEO manualmente.

La normalización debe:

- Utilizar HTTPS.
- Utilizar el dominio oficial tiendubi.com.
- Eliminar parámetros de seguimiento del canonical.
- Eliminar fragmentos del canonical.
- Aplicar una única convención de barra final.
- Evitar dobles barras.
- No modificar rutas privadas, endpoints API, archivos estáticos o recursos externos de forma indiscriminada.

# 3. CORRECCIÓN DEL SITEMAP

Modificar sitemap.xml para que contenga exclusivamente URLs canónicas, públicas e indexables.

Cada URL incluida deberá:

- Responder directamente con HTTP 200.
- No generar redirecciones.
- Tener un canonical autorreferencial.
- Ser accesible para Googlebot.
- Contener contenido real y prerenderizado.

Eliminar:

- URLs duplicadas.
- URLs privadas.
- URLs con redirecciones.
- URLs noindex.
- URLs inexistentes.
- URLs de deploy previews.
- URLs con parámetros innecesarios.

Conservar todas las páginas SEO válidas existentes.

Evaluar generar el sitemap automáticamente a partir de un registro centralizado de rutas públicas indexables, evitando mantener manualmente múltiples listados inconsistentes.

No inventar fechas lastmod. Utilizar fechas reales de modificación cuando exista una fuente confiable.

# 4. CORRECCIÓN DE METADATOS SEO

Unificar para cada página:

- Canonical.
- Open Graph og:url.
- URLs de WebPage.
- BreadcrumbList.
- Identificadores y URLs de datos estructurados.
- Referencias a otras páginas públicas.
- URLs de ofertas y aplicaciones, cuando corresponda.

La URL canonical debe coincidir exactamente con la URL final indexable.

Debe existir una sola etiqueta canonical por página.

Conservar:

- Títulos actuales.
- Meta descriptions.
- Open Graph.
- Twitter Cards.
- Datos estructurados válidos.
- Imágenes sociales.
- Contenido SEO específico de cada página.

# 5. ENLACES INTERNOS

Auditar y corregir todos los enlaces internos hacia páginas públicas SEO.

Los enlaces deben apuntar directamente a la URL canónica, sin pasar por redirecciones evitables.

Revisar especialmente:

- Home.
- Navegación.
- Footer.
- Breadcrumbs.
- Páginas por rubro.
- Páginas por funcionalidad.
- Enlaces relacionados.
- Enlaces hacia secciones mediante fragmentos.

Ejemplo:

Incorrecto:
 /comercios/control-de-stock

Correcto:
 /comercios/control-de-stock/

Preservar los parámetros de atribución y seguimiento donde sean necesarios.

No modificar ni romper los accesos externos de registro e inicio de sesión hacia OrdenApp.

# 6. REDIRECCIONES Y NETLIFY

Revisar las reglas existentes, su orden y sus interacciones con el prerenderizado.

Asegurar:

- Redirecciones permanentes únicamente donde correspondan.
- Ausencia de bucles.
- Ausencia de cadenas innecesarias.
- Ausencia de redirecciones de páginas válidas hacia la home.
- Ausencia de conflictos entre netlify.toml y _redirects.
- Correcta resolución de archivos index.html prerenderizados.
- Correcta preservación del fallback de Angular.
- Correcto tratamiento del dominio www.

Tener en cuenta que Netlify puede normalizar automáticamente las barras finales.

No implementar redirecciones artificiales que entren en conflicto con esa normalización.

No desactivar funcionalidades de Netlify sin verificar previamente sus consecuencias.

Las URLs antiguas deben continuar funcionando y conducir a su página equivalente.

# 7. ROBOTS E INDEXABILIDAD

Verificar robots.txt y las cabeceras HTTP.

Las páginas comerciales públicas deben poder rastrearse e indexarse.

Las siguientes secciones deben mantener sus restricciones existentes cuando corresponda:

- Panel privado.
- Autenticación.
- Recuperación de contraseña.
- Callbacks de pagos.
- Rutas internas.
- Deploy previews.
- Entornos de prueba.

Evitar aplicar noindex accidentalmente al dominio de producción.

No utilizar robots.txt como sustituto de canonicalización o noindex.

# 8. REGISTRO CENTRALIZADO DE PÁGINAS SEO

Implementar, si es compatible con la arquitectura actual, un registro centralizado de páginas públicas SEO.

Debe contener:

- Ruta pública.
- URL canónica.
- Estado de indexabilidad.
- Título.
- Descripción.
- Configuración de prerenderizado.
- Información necesaria para sitemap y enlaces internos.

Evitar duplicar información innecesariamente entre archivos.

Cuando se agregue una nueva landing SEO, el sistema debe facilitar que quede incorporada correctamente en:

- Rutas Angular.
- Prerenderizado.
- Sitemap.
- Canonical.
- Validaciones SEO automáticas.

# 9. AUDITORÍA SEO AUTOMATIZADA DEL BUILD

Ampliar o reemplazar de manera segura el script existente verify-commerce.mjs por una auditoría reutilizable para todas las páginas públicas de Tiendubi.

La auditoría local deberá comprobar:

- Existencia de HTML prerenderizado por cada URL.
- Sitemap válido.
- URLs canónicas únicas.
- Una sola etiqueta canonical por página.
- Títulos y descripciones no duplicados.
- H1 válido.
- Datos estructurados JSON-LD válidos.
- Ausencia de noindex en páginas públicas.
- Ausencia de enlaces internos rotos.
- Imágenes y recursos existentes.
- Consistencia entre sitemap y rutas públicas.

La auditoría debe fallar con un código de salida distinto de cero ante errores críticos.

Los mensajes deben identificar claramente la página afectada y la causa.

# 10. AUDITORÍA AUTOMÁTICA EN PRODUCCIÓN

Implementar un segundo script independiente que audite el sitio desplegado.

Por ejemplo:

scripts/verify-seo-production.mjs

Este script debe consultar https://tiendubi.com/sitemap.xml y evaluar todas sus URLs mediante solicitudes HTTP reales.

No seguir automáticamente las redirecciones durante la primera comprobación, para poder detectarlas.

Para cada URL comprobar:

- HTTP 200 directo.
- Redirecciones inesperadas.
- Canonical exactamente igual a la URL solicitada.
- Meta robots.
- X-Robots-Tag.
- Título.
- Description.
- H1.
- Contenido prerenderizado y relevante.
- Datos estructurados.
- Enlaces internos.
- Redirecciones de variantes no canónicas.
- Ausencia de soft 404.
- Ausencia de páginas que devuelven la home por error.

Generar un informe con:

- Total de URLs auditadas.
- URLs correctas.
- Errores críticos.
- Advertencias.
- Detalle por URL.
- Fecha y hora de ejecución.
- Duración de la auditoría.

Incluir límites de concurrencia, timeout, reintentos controlados para errores transitorios y mensajes útiles.

No confundir problemas temporales de red con errores SEO permanentes.

# 11. INTEGRACIÓN CON CI/CD

Integrar las validaciones con el proceso existente de desarrollo y despliegue.

Antes del despliegue:

- Ejecutar build.
- Ejecutar pruebas existentes.
- Ejecutar auditoría SEO del contenido generado.
- Bloquear cambios con errores críticos.

Después del despliegue:

- Ejecutar la auditoría sobre la versión realmente publicada.
- Verificar que corresponde al despliegue esperado.
- Reportar errores y advertencias.
- Evitar validar accidentalmente una versión anterior.

Usar el mecanismo de CI/CD que ya utiliza el proyecto.

Si resulta conveniente, agregar una GitHub Action con ejecución manual, programada y posterior a los despliegues confirmados.

No afirmar que existe una validación automática posterior al despliegue si no se comprobó su integración real.

# 12. PRUEBAS DE REGRESIÓN

Agregar pruebas específicas que detecten:

- Canonicals sin barra final cuando producción requiere barra final.
- URLs con redirecciones dentro del sitemap.
- Nuevas páginas sin prerenderizado.
- Páginas omitidas del sitemap.
- URLs privadas dentro del sitemap.
- Enlaces internos hacia variantes no canónicas.
- Tags noindex accidentales.
- Canonicals duplicados.
- Datos estructurados inconsistentes.
- Redirecciones en bucle.
- Rutas inexistentes que responden incorrectamente con contenido de la home.

Demostrar que las pruebas detectan al menos una reproducción controlada del problema original.

# 13. RESTRICCIONES

NO modificar:

- El diseño de las landings.
- La ubicación de la sección de precios.
- El precio de $14.999 ARS mensuales.
- La prueba gratuita de siete días.
- Las funcionalidades comerciales.
- La identidad visual.
- El contenido SEO existente sin justificación técnica.
- Las integraciones con OrdenApp.
- Las métricas y eventos de conversión.

No eliminar páginas SEO existentes para resolver problemas de redirección.

No crear nuevas landings en esta feature.

No introducir dependencias innecesarias.

# 14. CRITERIOS DE ACEPTACIÓN

La implementación estará completa únicamente cuando se compruebe:

- Todas las rutas públicas válidas conservan su contenido.
- Todas las URLs del sitemap responden directamente con HTTP 200 en producción.
- Todas las páginas tienen canonical consistente.
- No existen redirecciones inesperadas dentro del sitemap.
- Los enlaces internos públicos utilizan las URLs canónicas.
- Las páginas privadas conservan sus restricciones.
- El build de producción funciona.
- Las pruebas existentes continúan pasando.
- La auditoría SEO local funciona.
- La auditoría SEO de producción funciona.
- Existe un procedimiento automático y documentado para prevenir regresiones.

La indexación efectiva por parte de Google no puede garantizarse; el criterio técnico es que las páginas sean accesibles, rastreables y correctamente canonicalizadas.

# 15. INFORME FINAL

Entregar un informe detallado con:

1. Causa raíz confirmada.
2. Archivos modificados.
3. URLs auditadas.
4. Resultados antes y después.
5. Pruebas ejecutadas.
6. Validaciones de producción realmente realizadas.
7. Automatizaciones incorporadas.
8. Problemas pendientes, si existen.
9. Instrucciones para Google Search Console.
10. Procedimiento para agregar futuras páginas SEO sin provocar regresiones.

No limitarse a preparar un plan.

Implementar los cambios, ejecutar las pruebas disponibles y verificar los resultados.

Diferenciar claramente lo implementado, lo validado localmente y lo que depende de un despliegue posterior.


Estas tambien revisar..

https://tiendubi.com/comercios/cuentas-corrientes/
29 dic 2026
https://tiendubi.com/comercios/vinotecas/
29 dic 2026
https://tiendubi.com/comercios/control-de-stock/
29 dic 2026
https://tiendubi.com/comercios/punto-de-venta/
29 dic 2026
Filas por página:
1-4 de 4
