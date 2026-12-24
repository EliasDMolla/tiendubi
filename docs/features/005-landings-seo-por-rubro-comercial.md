# Feature: Landings SEO especializadas por rubro comercial

## Objetivo

Implementar cuatro páginas comerciales independientes dentro de Tiendubi, optimizadas para posicionamiento orgánico, captación de clientes y campañas publicitarias segmentadas.

Utilizar `/comercios` como página principal de referencia, manteniendo su identidad visual, calidad de diseño y estructura comercial.

## 1. Páginas requeridas

| URL | H1 | Búsqueda objetivo |
|---|---|---|
| `/comercios/distribuidoras` | Sistema de gestión para distribuidoras de bebidas | Software para distribuidoras de bebidas |
| `/comercios/mayoristas` | Sistema de gestión para mayoristas | Software de gestión mayorista |
| `/comercios/kioscos` | Sistema de gestión para kioscos y almacenes | Sistema de stock y ventas para kioscos |
| `/comercios/ferreterias` | Sistema de gestión para ferreterías | Software de gestión para ferreterías |

Todas deberán estar orientadas inicialmente al mercado argentino.

## 2. Contenido específico por rubro

### Distribuidoras de bebidas

Priorizar:

- Toma de pedidos desde el celular.
- Control de envases retornables.
- Cajones, botellas y saldos pendientes.
- Listas de precios por cliente.
- Pedidos y ventas.
- Cobranzas y cuentas corrientes.
- Control de stock.
- Gestión de sucursales.

Mostrar un ejemplo del circuito completo desde la toma del pedido hasta su entrega y cobranza.

### Mayoristas

Priorizar:

- Listas de precios mayoristas y minoristas.
- Precios diferenciados por cliente.
- Ventas por volumen.
- Cuentas corrientes.
- Cobros parciales.
- Compras y proveedores.
- Costos y márgenes de ganancia.
- Control de mercadería.

Mostrar un ejemplo de venta mayorista a crédito con pagos parciales.

### Kioscos y almacenes

Priorizar:

- Punto de venta rápido.
- Lectura de códigos de barras.
- Control de stock.
- Apertura y cierre de caja.
- Múltiples medios de pago.
- Actualización de precios.
- Reposición de productos.
- Control de ganancias diarias.

Mostrar cómo se desarrolla una jornada comercial, desde la apertura hasta el cierre de caja.

### Ferreterías

Priorizar:

- Organización de grandes catálogos.
- Identificación mediante códigos.
- Categorías de productos.
- Costos y precios de venta.
- Listas de precios.
- Control de existencias.
- Compras y proveedores.
- Cuentas corrientes de clientes.

Mostrar ejemplos prácticos utilizando herramientas, tornillos, accesorios y materiales.

Validar todas las funcionalidades contra el producto real antes de publicitarlas.

## 3. Estructura de cada landing

Cada página deberá contar con:

1. Hero comercial con título específico, propuesta de valor y CTA.
2. Imagen representativa del sector.
3. Precio vigente y condiciones de prueba gratuita.
4. Problemas frecuentes del rubro.
5. Funcionalidades relevantes.
6. Capturas reales del sistema.
7. Ejemplo práctico contextualizado.
8. Beneficios comerciales.
9. Preguntas frecuentes específicas.
10. Solicitud de demostración.
11. CTA final de registro.
12. Enlaces hacia otras soluciones comerciales relacionadas.

No utilizar testimonios inventados ni funcionalidades inexistentes.

## 4. Diseño y experiencia de usuario

Mantener el nivel visual de `/comercios`.

Reutilizar componentes compartidos, pero personalizar contenido, fotografías, ejemplos y jerarquía de funcionalidades.

Las páginas deben sentirse diseñadas específicamente para cada tipo de negocio.

Priorizar:

- Diseño responsive.
- Experiencia móvil.
- Claridad comercial.
- Velocidad de carga.
- Botones de conversión visibles.
- Imágenes optimizadas en WebP o AVIF.
- Accesibilidad.

Evitar contenido excesivamente genérico y secciones redundantes.

## 5. SEO individual

Implementar para cada página:

- Title único y descriptivo.
- Meta description específica.
- H1 único.
- Encabezados H2 y H3 semánticos.
- Canonical autorreferencial.
- Open Graph personalizado.
- Imagen social representativa.
- Twitter Cards.
- Datos estructurados válidos.
- Breadcrumbs.
- HTML prerenderizado.
- Inclusión en sitemap.xml.

No utilizar el mismo texto cambiando únicamente el nombre del rubro.

No duplicar íntegramente contenido de OrdenApp.

No crear páginas cuyo único propósito sea derivar tráfico hacia otra plataforma.

## 6. Enlazado interno

Modificar la sección «¿Cómo se usa en tu rubro?» de `/comercios` para incorporar enlaces HTML reales hacia las cuatro nuevas landings.

Cada landing deberá incluir:

- Enlace hacia `/comercios`.
- Breadcrumbs.
- Enlaces a rubros relacionados cuando resulten útiles.
- Navegación hacia la portada de Tiendubi.

Conservar los demás rubros actuales como contenido de `/comercios`, sin crear páginas adicionales en esta etapa.

## 7. Conversión comercial

Mantener las integraciones actuales con OrdenApp mientras no se realice una migración definitiva.

Informar transparentemente que el sistema se encuentra disponible a través de OrdenApp.

Personalizar el mensaje de WhatsApp según cada rubro.

Ejemplo:

«¡Hola! Estoy interesado en el sistema de gestión para ferreterías que vi en Tiendubi. Me gustaría coordinar una demostración para mi negocio».

No modificar los precios ni las condiciones comerciales existentes.

## 8. Analítica

Integrar las nuevas páginas con el sistema de analítica de Tiendubi, cuando esté disponible.

Registrar:

- Visitas por rubro.
- Fuente de adquisición.
- Campañas UTM.
- Clics en registro.
- Solicitudes de demostración.
- Clics en WhatsApp.
- Derivaciones hacia OrdenApp.
- Dispositivo.

Todas las páginas deberán pertenecer al producto Comercio, diferenciándose mediante un identificador de rubro y su ruta.

No contabilizar una derivación externa como un registro completado.

## 9. Arquitectura y mantenibilidad

Implementar componentes reutilizables y configuraciones independientes por rubro.

Centralizar:

- Metadatos.
- Configuración comercial.
- Funcionalidades.
- Imágenes.
- Preguntas frecuentes.
- Enlaces de registro.
- Mensajes de contacto.
- Identificadores de analítica.

Preparar la arquitectura para incorporar posteriormente vinotecas, dietéticas, pet shops y tiendas de ropa.

Evitar duplicar componentes completos innecesariamente.

## 10. Validaciones obligatorias

- Build de producción exitoso.
- Pruebas automatizadas.
- Prerenderizado de las cuatro nuevas rutas.
- Metadatos independientes.
- Canonicals correctos.
- Sitemap actualizado.
- Validación de datos estructurados.
- Ausencia de enlaces rotos.
- Revisión visual en escritorio y móvil.
- Verificación de los CTA.
- Validación de eventos de analítica, si el módulo está disponible.
- Ausencia de regresiones en las rutas existentes.

## 11. Restricciones

- No modificar OrdenApp.
- No cambiar el backend innecesariamente.
- No afectar perfiles públicos ni ventas online.
- No generar funcionalidades o afirmaciones comerciales falsas.
- No publicar automáticamente.
- No crear páginas adicionales fuera del alcance.

## 12. Entrega

Documentar los cambios, archivos modificados, títulos SEO, nuevas URLs, resultados de las pruebas y cualquier limitación pendiente.

El objetivo no es simplemente generar cuatro páginas nuevas, sino construir cuatro canales independientes de adquisición de clientes para Tiendubi Comercio.