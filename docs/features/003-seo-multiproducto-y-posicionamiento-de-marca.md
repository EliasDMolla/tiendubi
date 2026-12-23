# Feature: SEO integral y posicionamiento multiproducto de Tiendubi

## Objetivo

Transformar `tiendubi.com` en una plataforma multiproducto correctamente optimizada para buscadores, posicionando la marca Tiendubi como un ecosistema de sistemas de gestión, ventas online y soluciones digitales para negocios, comercios, profesionales y empresas.

Tomar como referencia la arquitectura, estructura semántica, estrategia SEO y datos estructurados implementados actualmente en `https://ordenapp.ar/`, adaptándolos a la identidad y las características propias de Tiendubi.

No realizar una copia visual de OrdenApp. Conservar la identidad, el diseño y la experiencia de usuario de Tiendubi.

## 1. Auditoría inicial

Antes de implementar cambios, analizar:

- Arquitectura actual del frontend.
- Rutas públicas y privadas.
- Metadatos SEO por página.
- HTML inicial entregado a los rastreadores.
- SSR, SSG y prerenderizado existentes.
- Jerarquía de encabezados H1, H2 y H3.
- Canonicals.
- Sitemap XML.
- Robots.txt.
- Datos estructurados JSON-LD.
- Open Graph y Twitter Cards.
- Redirecciones y configuración de Netlify.
- Enlazado interno.
- Rendimiento y Core Web Vitals.
- Compatibilidad con dispositivos móviles.
- Posibles problemas de contenido duplicado.
- Referencias obsoletas al posicionamiento anterior de Tiendubi.

Auditar también `ordenapp.ar` como referencia funcional y SEO.

Identificar qué elementos pueden adaptarse a Tiendubi y cuáles no corresponden a su arquitectura actual.

## 2. Nuevo posicionamiento de marca

Tiendubi debe dejar de posicionarse exclusivamente como una plataforma de venta de productos digitales desde Instagram y WhatsApp.

El nuevo posicionamiento general será:

**Tiendubi: sistemas de gestión y soluciones digitales para negocios.**

La plataforma debe comunicar claramente sus distintas soluciones:

- Gestión comercial.
- Gestión financiera.
- Gestión inmobiliaria.
- Ventas online.
- Software y automatizaciones para empresas.

Mantener una distinción transparente entre los servicios propios de Tiendubi y aquellos actualmente proporcionados por OrdenApp.

No presentar como productos propios funcionalidades que todavía pertenecen a plataformas externas.

## 3. Optimización SEO de la página principal

URL: `https://tiendubi.com/`

Implementar o mejorar los siguientes elementos:

**Title:**

Tiendubi | Sistemas de gestión y ventas online para negocios

**Meta description:**

Soluciones para gestionar comercios, controlar ventas y stock, administrar finanzas y alquileres, vender online y digitalizar tu empresa.

**H1:**

Sistemas de gestión y soluciones digitales para tu negocio.

**Texto introductorio:**

Encontrá las herramientas que necesitás para administrar tu comercio, organizar tus finanzas, gestionar propiedades, vender online o digitalizar tu empresa.

Optimizar semánticamente las tarjetas de productos utilizando encabezados H2 descriptivos:

- Sistema de gestión para comercios.
- Software de gestión financiera.
- Sistema de gestión inmobiliaria.
- Plataforma de ventas online.
- Desarrollo de software para empresas.

Cada solución debe contar con una descripción clara, beneficios concretos, público objetivo y enlaces descriptivos.

Evitar keyword stuffing, contenido redundante y textos creados únicamente para posicionar palabras clave.

## 4. Arquitectura SEO multiproducto

Preparar una arquitectura escalable organizada por intención de búsqueda:

| Ruta | Intención principal |
|---|---|
| `/` | Sistemas de gestión para negocios |
| `/comercios` | Software de gestión comercial |
| `/finanzas` | Sistema de gestión financiera |
| `/inmobiliaria` | Software inmobiliario |
| `/ventas-online` | Ventas por Instagram y WhatsApp |
| `/empresas` | Software a medida y automatizaciones |

Conservar y optimizar las rutas existentes.

No crear páginas vacías, contenido duplicado ni landings cuya única finalidad sea redirigir al visitante hacia OrdenApp.

Cuando una solución todavía dependa de OrdenApp, utilizar enlaces y llamadas a la acción transparentes.

Las nuevas páginas deberán tener contenido genuinamente útil antes de incorporarse al sitemap o habilitar su indexación.

## 5. Preservar la landing original de ventas online

La ruta `/ventas-online` debe conservar el posicionamiento histórico de Tiendubi como plataforma de ventas mediante un enlace.

Optimizar específicamente para:

- Vender por Instagram.
- Vender por WhatsApp.
- Vender productos digitales.
- Vender ebooks, cursos y archivos.
- Cobrar servicios online.
- Gestionar reservas y turnos.
- Crear un link de venta con Mercado Pago.
- Tienda de productos digitales en Argentina.

Mantener:

- Diseño existente.
- Planes y precios.
- Preguntas frecuentes.
- Funcionalidades.
- Registro de usuarios.
- Integraciones con Mercado Pago.
- Perfiles públicos.
- URLs de venta existentes.

Asignar metadatos exclusivos a esta landing.

No trasladar sus preguntas frecuentes, textos comerciales ni datos estructurados específicos a la nueva página principal.

## 6. Datos estructurados Schema.org

Implementar datos estructurados JSON-LD válidos y coherentes con el contenido visible.

Para la página principal, evaluar:

- `Organization`.
- `WebSite`.
- `WebPage`.
- `ItemList` para enumerar las soluciones disponibles.

Para las páginas de producto, utilizar cuando corresponda:

- `SoftwareApplication`.
- `Service`.
- `BreadcrumbList`.
- `WebPage`.

Definir correctamente:

- Identificadores `@id` persistentes.
- Nombre de marca.
- URL oficial.
- Logo.
- Descripción.
- Idioma `es-AR`.
- Área de servicio.
- Proveedor real de cada solución.

No inventar valoraciones, testimonios, cantidad de usuarios, premios, precios ni funcionalidades.

No representar todos los productos como una única aplicación si técnicamente son servicios independientes.

Validar los esquemas mediante herramientas de validación de Schema.org y Google cuando estén disponibles.

## 7. Open Graph y redes sociales

Actualizar completamente la metadata social de la página principal.

Revisar:

- `og:title`.
- `og:description`.
- `og:image`.
- `og:image:alt`.
- `og:url`.
- `og:type`.
- `og:site_name`.
- `og:locale`.
- Twitter Cards.

Eliminar las referencias obsoletas que describen a toda la plataforma como un link de venta para Instagram y WhatsApp.

Generar o adaptar una imagen Open Graph multiproducto de 1200 × 630 píxeles, coherente con la identidad visual de Tiendubi.

Mantener una imagen específica para `/ventas-online`.

## 8. SEO técnico

Garantizar que todas las páginas públicas indexables:

- Respondan con HTTP 200.
- Tengan un único H1.
- Posean títulos y descripciones diferenciados.
- Tengan canonical autorreferencial.
- Entreguen el contenido principal y sus metadatos en el HTML inicial mediante SSR o prerenderizado cuando corresponda.
- Sean accesibles sin autenticación.
- Funcionen correctamente con JavaScript deshabilitado en la medida que permita su arquitectura.
- Sean rastreables mediante enlaces HTML reales.
- No presenten errores de hidratación.
- No dependan exclusivamente de metadata modificada después de la carga de Angular.

Revisar las reglas de Netlify, especialmente el fallback de la SPA, para evitar falsos HTTP 200, soft 404 y contenido incorrecto en rutas prerenderizadas.

No redirigir la página principal a `/ventas-online`.

## 9. Sitemap, robots e indexación

Actualizar `sitemap.xml` para incluir exclusivamente URLs canónicas, públicas, indexables y con contenido útil.

Excluir:

- Paneles administrativos.
- Rutas privadas.
- Autenticación.
- Páginas de pruebas.
- URLs duplicadas.
- Redirecciones.
- Flujos internos de compra y pago.

Revisar `robots.txt` y las etiquetas robots.

Verificar que Google pueda acceder a los recursos necesarios para renderizar correctamente las páginas públicas.

Mantener consistencia entre sitemap, canonicals, enlaces internos y reglas de indexación.

No modificar fechas `lastmod` artificialmente.

## 10. Enlazado interno y autoridad temática

Crear una estructura de navegación que permita descubrir fácilmente todas las soluciones.

Implementar enlaces contextuales entre servicios relacionados únicamente cuando aporten valor al usuario.

Utilizar textos de enlace descriptivos, evitando depender exclusivamente de expresiones como “Ver más” o “Conocer”.

Preparar una arquitectura que permita incorporar posteriormente:

- Guías y tutoriales.
- Casos de uso.
- Recursos para emprendedores.
- Comparativas de sistemas de gestión.
- Soluciones por rubro comercial.
- Preguntas frecuentes específicas por producto.

No generar masivamente artículos ni páginas SEO en esta etapa.

## 11. Identidad visual y experiencia de usuario

Mantener el diseño actual de Tiendubi como base.

Mejorar cuando corresponda:

- Claridad de la propuesta de valor.
- Diferenciación entre productos.
- Navegación.
- Jerarquía visual.
- Accesibilidad.
- Conversión de visitantes.
- Experiencia móvil.
- Velocidad de carga.

El SEO debe integrarse naturalmente en la interfaz.

No convertir la página principal en una landing excesivamente extensa, saturada de palabras clave o tarjetas repetitivas.

## 12. Compatibilidad con una futura migración

Preparar la arquitectura para que, si en el futuro los productos de OrdenApp pasan a operar bajo Tiendubi, puedan integrarse sin rehacer nuevamente la estructura SEO.

Centralizar cuando sea técnicamente conveniente:

- Configuración de marca.
- Datos de productos.
- Metadatos.
- Dominios de destino.
- URLs comerciales.
- Información de contacto.
- Configuración de datos estructurados.

Sin embargo, **no ejecutar todavía la migración de marca ni de dominio de OrdenApp**.

No implementar redirecciones permanentes desde `ordenapp.ar` hacia Tiendubi sin autorización explícita.

## 13. Restricciones obligatorias

- No modificar el backend ni la base de datos.
- No modificar el repositorio de OrdenApp.
- No romper usuarios, perfiles públicos ni enlaces existentes.
- No alterar pagos, suscripciones ni reservas.
- No modificar precios ni condiciones comerciales.
- No incorporar afirmaciones comerciales falsas.
- No duplicar íntegramente contenido de OrdenApp.
- No ejecutar cambios irreversibles.
- No publicar automáticamente en producción.
- Respetar las convenciones del repositorio y las instrucciones de `AGENTS.md`, si existe.

## 14. Validación obligatoria

Ejecutar todas las verificaciones aplicables:

- Build de producción.
- Pruebas automatizadas.
- Validación de rutas públicas.
- Inspección del HTML generado.
- Validación de títulos y metadatos por URL.
- Validación de JSON-LD.
- Validación de canonicals.
- Validación del sitemap.
- Detección de enlaces rotos.
- Detección de redirecciones incorrectas.
- Pruebas responsive.
- Pruebas de regresión de la landing `/ventas-online`.
- Revisión de rendimiento y accesibilidad.

No considerar completada la tarea únicamente porque el build funciona.

## 15. Informe final

Entregar un informe que incluya:

1. Diagnóstico SEO inicial.
2. Problemas encontrados.
3. Cambios implementados.
4. Archivos modificados.
5. Metadatos anteriores y nuevos por página.
6. Arquitectura SEO resultante.
7. Resultados reales de las validaciones.
8. Riesgos y tareas pendientes.
9. Instrucciones para desplegar.
10. URLs que posteriormente deberán inspeccionarse en Google Search Console.

Documentar la implementación siguiendo las convenciones existentes dentro de `docs/features/`.

El objetivo final es que Google comprenda correctamente que Tiendubi es una plataforma multiproducto de soluciones digitales para negocios, conservando al mismo tiempo el posicionamiento específico de cada producto.

Priorizar calidad, mantenibilidad, contenido útil y crecimiento orgánico sostenible por encima de la cantidad de páginas indexadas.