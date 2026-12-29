import { Sector } from './sector-paths';
import { commerce } from './commerce.config';

type Pair = readonly [string, string];
interface SectorPage {
  title: string;
  description: string;
  alt?: string;
  heading?: string;
  related: readonly Sector[];
  pitch: string;
  problem: string;
  features: readonly Pair[];
  example: string;
  steps: readonly Pair[];
  screens: readonly (typeof commerce.screens)[number][];
  faq: readonly Pair[];
  demo: string;
}

const [pos, sales, stock, prices, reports] = commerce.screens;

export const pages: Record<Sector, SectorPage> = {
  distribuidoras: {
    title: 'Software para distribuidoras de bebidas | Tiendubi',
    description: 'Tomá pedidos desde el celular, controlá cajones y botellas retornables por cliente y registrá las cobranzas de tu distribuidora de bebidas en Argentina.',
    related: ['gestion-de-pedidos', 'listas-de-precios', 'cuentas-corrientes'],
    alt: 'Repartidor con un celular junto a cajones de bebidas retornables',
    pitch: 'Antes de salir al reparto, revisá qué pidió cada negocio, cuánto debe y qué envases tiene que devolver.',
    problem: '¿Te pagaron la bebida pero faltan cajones?',
    features: [
      ['Pedidos en la calle', 'Cargá el pedido desde el celular con conexión a internet. Elegí la lista del cliente para evitar diferencias entre lo acordado y lo que cobra el repartidor.'],
      ['Stock por sucursal', 'Revisá cuántos packs quedan en cada depósito antes de confirmar la entrega. Elegí la sucursal que va a despachar la mercadería.'],
      ['Envases y cobranzas', 'Registrá las entregas y devoluciones de cajones y botellas. Consultá el saldo de retornables por separado de la cuenta corriente en pesos.']
    ],
    example: 'Un reparto de diez cajones a un almacén',
    steps: [
      ['Pedido', 'El lunes, el almacenero pide diez cajones a $12.000 cada uno. Con su lista de precios, el pedido suma $120.000.'],
      ['Entrega', 'Al entregar los diez cajones, convertís el pedido en venta. El cliente devuelve ocho cajones vacíos. Quedan dos pendientes.'],
      ['Cobranza', 'Recibís $90.000 por transferencia y quedan $30.000 en cuenta corriente. Aunque el cliente termine de pagar, todavía podés consultar los dos cajones pendientes.']
    ],
    screens: [stock, sales],
    faq: [
      ['¿Puedo tomar pedidos fuera del depósito?', 'Sí. Abrí el sistema en el navegador del celular con acceso a internet y cargá el pedido para el cliente.'],
      ['¿Qué pasa si me devuelven las botellas otro día?', 'Registrá la devolución cuando recibas las botellas. El saldo de envases se lleva por cliente, independientemente del pago de la venta.'],
      ['¿Cómo organizo el despacho desde varias sucursales?', 'Revisá las existencias por sucursal antes de preparar el reparto. Si trabajás con varios depósitos, consultanos por la configuración para tu equipo.']
    ],
    demo: 'Veamos cómo cargar un pedido y registrar la devolución de envases.'
  },
  mayoristas: {
    title: 'Software de gestión mayorista y listas de precios | Tiendubi',
    description: 'Gestioná ventas por volumen, precios mayoristas y minoristas, cobros parciales y compras a proveedores. Consultá el saldo de cada cliente antes de despachar.',
    related: ['listas-de-precios', 'gestion-de-pedidos'],
    alt: 'Responsable de un mayorista revisando cajas en el depósito',
    pitch: 'Vendé por volumen con la lista que corresponde a cada cliente. Seguí los pagos parciales y revisá cuánto margen te deja cada operación.',
    problem: '¿Qué precio ofrecer en el próximo pedido?',
    features: [
      ['Listas para cada canal', 'Separá los precios mayoristas de los minoristas. Si una compra por volumen tiene condiciones especiales, ajustá la lista y seleccionala al vender.'],
      ['Compras y margen', 'Registrá la mercadería recibida de cada proveedor. Compará el último costo con el precio por caja antes de ofrecer un descuento.'],
      ['Crédito a comercios', 'Revisá las ventas y los pagos de la cuenta corriente antes de aceptar otro pedido. Así podés acordar cuánto cobrar en el próximo despacho.']
    ],
    example: 'Una venta a crédito con dos pagos parciales',
    steps: [
      ['Venta por volumen', 'Un autoservicio lleva 20 cajas a $15.000. Registrás $300.000 en cuenta corriente con la lista mayorista.'],
      ['Primer pago', 'El viernes recibís una transferencia de $120.000. Registrás el cobro y el saldo baja a $180.000.'],
      ['Próxima entrega', 'El martes el cliente paga otros $100.000. Antes de sumar mercadería nueva, podés mostrarle los $80.000 que todavía debe.']
    ],
    screens: [prices, sales],
    faq: [
      ['¿Puedo vender el mismo artículo al por mayor y al público?', 'Sí. Definí una lista para cada canal y elegí la que corresponda antes de cerrar la venta.'],
      ['¿Cómo sé si me conviene bajar el precio por caja?', 'Si una caja cuesta $12.000 y la vendés a $15.000, quedan $3.000 antes de otros gastos. Ese margen representa el 20 % del precio de venta. Compará el costo actualizado con cada lista.'],
      ['¿Tengo que esperar a que paguen todo?', 'Podés registrar cada cobro parcial en la cuenta corriente y consultar cuánto falta pagar.']
    ],
    demo: 'Probemos una venta mayorista con tu lista de precios y dos cobranzas.'
  },
  kioscos: {
    title: 'Sistema de stock y ventas para kioscos y almacenes | Tiendubi',
    description: 'Cobrá con código de barras, combiná medios de pago y controlá la caja de tu kiosco o almacén. Revisá el stock y las ganancias estimadas del día.',
    related: ['punto-de-venta', 'control-de-caja'],
    alt: 'Kiosquero atendiendo en un mostrador de golosinas',
    pitch: 'Encontrá el precio de cada producto sin frenar la fila. Al terminar el turno, revisá la caja y decidí qué reponer mañana.',
    problem: '¿La caja coincide con lo vendido en el turno?',
    features: [
      ['Cobro en el mostrador', 'Leé el código de barras o buscá el producto por nombre. Si el cliente paga una parte en efectivo y otra por transferencia, registrá ambos importes.'],
      ['Precios al día', 'Cuando llegue el proveedor, actualizá los costos y revisá el precio de venta. Consultá cuántas unidades quedan antes de pedir otro pack.'],
      ['Cierre diario', 'Compará el efectivo contado con el esperado. Revisá aparte las ventas y las ganancias estimadas del día para distinguir lo cobrado de lo ganado.']
    ],
    example: 'Un turno de ocho horas en el kiosco',
    steps: [
      ['08:00 · Apertura', 'Abrís caja con $15.000 de cambio. Ese dinero forma parte del efectivo inicial del turno.'],
      ['12:30 · Hora pico', 'Una compra de bebidas y galletitas suma $8.000. Registrás $3.000 en efectivo y $5.000 por transferencia en la misma venta.'],
      ['16:00 · Cierre', 'En total cobraste $85.000 en efectivo y $42.000 por transferencia. Sin retiros ni otros movimientos, deberías contar $100.000 en el cajón.']
    ],
    screens: [pos, reports],
    faq: [
      ['¿Necesito un lector para empezar?', 'Podés buscar por nombre o código. En dispositivos compatibles también podés escanear con la cámara si le das permiso al navegador.'],
      ['¿Cómo preparo la reposición de mañana?', 'Revisá las existencias de los artículos de mayor salida y comparalas con lo vendido durante el día antes de armar el pedido.'],
      ['¿Por qué las ventas superan al efectivo de la caja?', 'Las transferencias y otros medios de pago también suman ventas. Para contar el cajón, revisá el saldo inicial y los movimientos en efectivo.']
    ],
    demo: 'Hagamos una venta con pago combinado y revisemos el cierre de turno.'
  },
  ferreterias: {
    title: 'Software para ferreterías | Stock, costos y ventas | Tiendubi',
    description: 'Organizá herramientas, tornillos y materiales por categoría y código. Controlá stock, costos de reposición y cuentas corrientes en tu ferretería.',
    related: ['control-de-stock', 'punto-de-venta'],
    alt: 'Ferretera midiendo una pieza en el mostrador de herramientas',
    pitch: 'Distinguí piezas de medidas parecidas, consultá las existencias y revisá el costo antes de pasarle un precio al cliente.',
    problem: '¿Cómo encontrar la pieza exacta entre miles de artículos?',
    features: [
      ['Catálogo por categoría', 'Agrupá herramientas, fijaciones y accesorios. Asigná códigos distintos a cada medida para evitar que la venta de un tornillo descuente otro.'],
      ['Reposición de materiales', 'Registrá compras por proveedor y revisá el costo actualizado. Compará las existencias con la cantidad que pide el cliente antes de cotizar.'],
      ['Precios para profesionales', 'Usá listas distintas para público y profesionales. Si un contratista retira materiales a crédito, consultá los pagos y el saldo en su cuenta corriente.']
    ],
    example: 'Una compra para instalar dos estantes',
    steps: [
      ['Mostrador', 'Un instalador pide una mecha, 12 tornillos de 6 × 40 mm y 12 tarugos. Buscás la mecha en herramientas y verificás el código de los tornillos.'],
      ['Venta', 'Quedan 30 tornillos de esa medida. Aplicás la lista del instalador y registrás la venta a crédito. El stock baja a 18 sin afectar los de 6 × 50 mm.'],
      ['Reposición', 'El proveedor entrega una caja de 100 unidades. Si llevás el stock por unidad, registrás 100 tornillos y su costo unitario. Ahora hay 118 disponibles.']
    ],
    screens: [stock, prices],
    faq: [
      ['¿Cómo diferencio accesorios de varias medidas?', 'Creá un artículo por medida, con código propio y la dimensión en el nombre. Ubicalos en la misma categoría para consultarlos juntos.'],
      ['¿Qué hago si cambia el costo de las herramientas?', 'Registrá la compra al proveedor con el nuevo costo y revisá los recargos y excepciones de cada lista antes de vender.'],
      ['¿Puedo consultar cuánto debe un contratista?', 'Sí. En su cuenta corriente podés revisar las ventas a crédito, los pagos registrados y el saldo pendiente.']
    ],
    demo: 'Veamos cómo buscar piezas por código y vender con una lista profesional.'
  },
  'bazares': {
    heading: 'Sistema de gestión para bazares',
    title: 'Sistema de gestión para bazares | Tiendubi',
    description: 'Distinguí modelos, medidas y juegos de vajilla por código. Consultá cuántas piezas quedan en cada local antes de ofrecer un juego completo.',
    pitch: 'Distinguí modelos, medidas y juegos de vajilla por código. Consultá cuántas piezas quedan en cada local antes de ofrecer un juego completo.',
    problem: '¿Alcanzan las piezas para armar la mesa?',
    features: [
      ['Medidas', 'Incluí el diámetro en el nombre del plato. Dos platos blancos de 22 y 26 cm pueden verse iguales en la foto.'],
      ['Presentaciones', 'Si recibís juegos cerrados y piezas sueltas, asignales códigos distintos y contá cada presentación por separado.'],
      ['Mostrador', 'Buscá el código de la pieza que el cliente trae de muestra y revisá su precio antes de sumarla al carrito.']
    ],
    example: 'Una clienta quiere ocho platos del mismo modelo',
    steps: [
      ['Consulta', 'En el salón figuran diez platos blancos. Seis son de 22 cm y cuatro de 26 cm.'],
      ['Otra sucursal', 'Buscá el código de 22 cm en el segundo local. Hay tres. Coordiná el traslado de dos antes de cerrar la venta.'],
      ['Venta', 'Con las ocho piezas disponibles, registrá ocho unidades a $4.500. El total es $36.000.']
    ],
    screens: [stock, pos],
    faq: [
      ['¿Cómo registro una taza rota?', 'Revisá la existencia física y registrá la baja en stock antes de volver a ofrecer esa taza.'],
      ['¿Puedo abrir un juego para vender por unidad?', 'Si manejás dos códigos, ajustá las cantidades de ambos al abrirlo. Vender una pieza suelta descuenta del código elegido.']
    ],
    demo: 'Probemos una búsqueda por modelo y medida',
    related: ['control-de-stock', 'punto-de-venta']
  },
  'pet-shops': {
    heading: 'Software de gestión para pet shops',
    title: 'Software de gestión para pet shops | Tiendubi',
    description: 'Separá el alimento por marca, fórmula y peso. Revisá qué bolsas se vendieron y cuáles quedan para atender pedidos de clientes habituales.',
    pitch: 'Separá el alimento por marca, fórmula y peso. Revisá qué bolsas se vendieron y cuáles quedan para atender pedidos de clientes habituales.',
    problem: 'La marca coincide, pero cambia la fórmula',
    features: [
      ['Catálogo', 'Nombrá cada bolsa con la etapa de vida, el tamaño del animal y los kilos. Usá un código por presentación.'],
      ['Recompra', 'Consultá el historial de ventas para identificar la presentación antes de preparar otro pedido.'],
      ['Reposición', 'Compará la salida de bolsas grandes y chicas con el stock actual antes de llamar al proveedor.']
    ],
    example: 'Un pedido de dos bolsas de 15 kg',
    steps: [
      ['Identificación', 'El cliente pide alimento para perro adulto. Confirmá que busca la fórmula para razas pequeñas.'],
      ['Disponibilidad', 'Hay dos bolsas de 15 kg y cinco de 3 kg. Elegí el código de la bolsa grande al cargar el pedido.'],
      ['Entrega', 'Al entregar, registrá la venta de dos bolsas a $42.000 cada una y el cobro de $84.000.']
    ],
    screens: [stock, sales],
    faq: [
      ['¿Cómo diferencio dos alimentos de igual peso?', 'Agregá la fórmula al nombre y usá códigos propios para cada variedad, incluso si tienen el mismo precio.'],
      ['¿Y si vendo alimento fraccionado?', 'Podés llevar paquetes de peso fijo como artículos separados. Al fraccionar, ajustá también la cantidad de bolsas cerradas.']
    ],
    demo: 'Revisemos cómo organizar tus marcas de alimento',
    related: ['control-de-stock', 'gestion-de-pedidos']
  },
  'tiendas-de-ropa': {
    heading: 'Sistema de gestión para tiendas de ropa',
    title: 'Sistema de gestión para tiendas de ropa | Tiendubi',
    description: 'Consultá dónde queda un talle y registrá la venta del color correcto. Cada combinación se carga como producto con su propio código.',
    pitch: 'Consultá dónde queda un talle y registrá la venta del color correcto. Cada combinación se carga como producto con su propio código.',
    problem: 'Quedan cuatro camisas, ¿hay una azul en M?',
    features: [
      ['Modelo', 'Usá una raíz común para la prenda y agregá color y talle al código, por ejemplo LIN-AZ-M.'],
      ['Sucursales', 'Revisá las cantidades del código exacto antes de mandar a la clienta a otro local.'],
      ['Temporada', 'Consultá las ventas de las prendas que querés reponer y comparalas con las unidades que siguen en el perchero.']
    ],
    example: 'Una venta entre dos locales',
    steps: [
      ['Prueba', 'La clienta se prueba una camisa azul en S y pide un talle más. En el local solo queda M en blanco.'],
      ['Consulta', 'Buscá LIN-AZ-M en la sucursal del centro y confirmá con el equipo que tiene una unidad.'],
      ['Cobro', 'La clienta pasa por el centro. Allí registran la venta por $28.000 con el código del talle M azul.']
    ],
    screens: [stock, sales],
    faq: [
      ['¿Tengo que cargar cada talle?', 'Para consultar existencias por talle y color, creá un producto por combinación. Incluí ambos datos en el nombre.'],
      ['¿Cómo distingo prendas iguales de temporadas distintas?', 'Agregá la temporada al código si querés llevar existencias separadas, por ejemplo LIN-AZ-M-26.']
    ],
    demo: 'Veamos cómo encontrar una prenda entre sucursales',
    related: ['control-de-stock', 'punto-de-venta']
  },
  'dieteticas': {
    heading: 'Software de gestión para dietéticas',
    title: 'Software de gestión para dietéticas | Tiendubi',
    description: 'Organizá paquetes de distinto peso y revisá el precio de cada presentación cuando cambia el costo de frutos secos, semillas o cereales.',
    pitch: 'Organizá paquetes de distinto peso y revisá el precio de cada presentación cuando cambia el costo de frutos secos, semillas o cereales.',
    problem: 'El proveedor cotiza por kilo y vos vendés por paquete',
    features: [
      ['Costo por porción', 'Calculá cuánto insumo lleva cada paquete y sumá el envase antes de cargar su costo.'],
      ['Stock en góndola', 'Diferenciá paquetes de 250 g y 500 g por código para contar lo que ya está listo para vender.'],
      ['Precios', 'Revisá el recargo de la lista y ajustá el precio de una presentación si el costo del envase pesa más en el paquete chico.']
    ],
    example: '¿Cuánto cuesta preparar un paquete de almendras?',
    steps: [
      ['Compra', 'El kilo cuesta $16.000. Si lo dividís en cuatro partes iguales, cada porción de 250 g lleva $4.000 de almendras.'],
      ['Envase', 'Sumá $200 por bolsa. Cargá $4.200 como costo del paquete, sin contar otros gastos.'],
      ['Precio', 'Con un recargo del 30 % sobre ese costo, el precio de referencia es $5.460.']
    ],
    screens: [prices, stock],
    faq: [
      ['¿El sistema calcula el fraccionamiento?', 'En este ejemplo hacés la división antes de cargar el costo. Registrá las unidades preparadas por presentación.'],
      ['¿Puedo usar una balanza conectada?', 'Si dependés de una balanza, consultá por el modelo antes de contratar. El circuito descrito usa paquetes de peso fijo.']
    ],
    demo: 'Traé un costo por kilo y revisemos tus precios',
    related: ['listas-de-precios', 'control-de-stock']
  },
  'vinotecas': {
    heading: 'Sistema de gestión para vinotecas',
    title: 'Sistema de gestión para vinotecas | Tiendubi',
    description: 'Buscá vinos por etiqueta y cosecha, verificá las botellas disponibles y cotizá pedidos de restaurantes con una lista propia.',
    pitch: 'Buscá vinos por etiqueta y cosecha, verificá las botellas disponibles y cotizá pedidos de restaurantes con una lista propia.',
    problem: 'Una misma etiqueta puede tener varias cosechas',
    features: [
      ['Bodega y año', 'Incluí varietal y añada en el nombre. Usá códigos diferentes cuando necesites distinguir partidas de años distintos.'],
      ['Venta por caja', 'Si llevás el stock por botella, cargá la cantidad de botellas de cada caja para mantener una sola unidad de conteo.'],
      ['Gastronomía', 'Elegí la lista del restaurante al cotizar y revisá el importe por botella antes de confirmar el pedido.']
    ],
    example: 'Dos cajas de seis para un restaurante',
    steps: [
      ['Pedido', 'Te piden doce botellas de malbec 2023. Tenés diez de esa cosecha y ocho de 2024.'],
      ['Acuerdo', 'El restaurante acepta seis de cada año. Agregá dos renglones al pedido con los códigos correspondientes.'],
      ['Entrega', 'A $8.500 por botella, registrá la venta por $102.000. Quedan cuatro de 2023 y dos de 2024.']
    ],
    screens: [prices, stock],
    faq: [
      ['¿Cómo registro una caja mixta?', 'Cargá un renglón por etiqueta y cosecha con la cantidad de botellas incluida en la selección.'],
      ['¿Puedo tener un precio para restaurantes?', 'Sí. Configurá una lista para gastronomía y revisá los precios de las etiquetas que ofrecés por volumen.']
    ],
    demo: 'Armemos un pedido con dos cosechas',
    related: ['listas-de-precios', 'gestion-de-pedidos']
  },
  'punto-de-venta': {
    heading: 'Sistema de punto de venta',
    title: 'Sistema de punto de venta | Tiendubi',
    description: 'Buscá productos por código, armá el carrito y registrá cómo te pagaron. Al confirmar la venta se actualizan las existencias.',
    pitch: 'Buscá productos por código, armá el carrito y registrá cómo te pagaron. Al confirmar la venta se actualizan las existencias.',
    problem: '¿Cómo cobrar cuando el cliente combina medios de pago?',
    features: [
      ['Productos', 'En una ferretería, verificá la medida de la mecha por código antes de cargar la cantidad.'],
      ['Precio', 'Revisá la lista y el total del carrito con el cliente. Corregí las cantidades antes de confirmar.'],
      ['Cobro', 'Distribuí el importe entre los medios usados. En caja vas a necesitar distinguir cuánto entró en billetes.']
    ],
    example: 'Un cobro dividido en el kiosco',
    steps: [
      ['Carrito', 'Cargá dos bebidas de $2.500 y un paquete de galletitas de $1.800.'],
      ['Pago', 'El cliente entrega $4.000 en efectivo y transfiere $2.800. Verificá la acreditación en tu cuenta.'],
      ['Control', 'Confirmá la venta por $6.800 y revisala en el historial. Al contar el efectivo del turno corresponden $4.000.']
    ],
    screens: [pos, sales],
    faq: [
      ['¿Funciona sin conexión?', 'Necesitás internet para operar desde el navegador del local.'],
      ['¿El registro del pago confirma la transferencia?', 'Verificá el ingreso en tu banco o billetera antes de entregar la mercadería.']
    ],
    demo: 'Probá una venta con dos medios de pago',
    related: ['control-de-caja', 'control-de-stock']
  },
  'control-de-stock': {
    heading: 'Software de control de stock',
    title: 'Software de control de stock | Tiendubi',
    description: 'Consultá existencias por producto y sucursal, registrá entradas y revisá las ventas antes de reponer mercadería.',
    pitch: 'Consultá existencias por producto y sucursal, registrá entradas y revisá las ventas antes de reponer mercadería.',
    problem: '¿Falta mercadería o está en otro local?',
    features: [
      ['Identificación', 'En un bazar, buscá la medida exacta por código. En indumentaria, usá un código por talle y color.'],
      ['Movimientos', 'Registrá el ingreso donde recibiste la mercadería. Cuando la trasladás entre sucursales, usá la transferencia de stock.'],
      ['Verificación', 'Si el conteo difiere, revisá las ventas y movimientos de esa sucursal antes de ajustar cantidades.']
    ],
    example: 'Reposición de termos en el salón',
    steps: [
      ['Conteo', 'El local tiene tres termos de un litro y el depósito, registrado como otra sucursal, tiene nueve.'],
      ['Traslado', 'Al mover cuatro al local, registrá la transferencia. Quedan siete en el salón y cinco en el depósito.'],
      ['Salida', 'Vendé dos en el salón. Al consultar ese código deberías encontrar cinco unidades en cada ubicación.']
    ],
    screens: [stock, sales],
    faq: [
      ['¿Dónde registro una compra?', 'Registrá la entrada en la sucursal que recibe los productos. Revisá el costo cuando cambie la factura del proveedor.'],
      ['¿El stock distingue colores por la foto?', 'La cantidad corresponde al producto cargado. Usá códigos distintos para consultar cada color por separado.']
    ],
    demo: 'Revisemos una transferencia entre sucursales',
    related: ['punto-de-venta', 'gestion-de-pedidos']
  },
  'control-de-caja': {
    heading: 'Sistema de control de caja para comercios',
    title: 'Sistema de control de caja para comercios | Tiendubi',
    description: 'Abrí el turno con el cambio disponible, registrá ingresos y retiros y compará el efectivo contado con los movimientos de caja.',
    pitch: 'Abrí el turno con el cambio disponible, registrá ingresos y retiros y compará el efectivo contado con los movimientos de caja.',
    problem: '¿Por qué la venta del día supera lo que hay en el cajón?',
    features: [
      ['Apertura', 'Al cambiar de turno en un kiosco, contá el fondo inicial y registralo antes del primer cobro.'],
      ['Movimientos', 'Dejá asentado el retiro para gastos del local. Separá las transferencias de las ventas cobradas en efectivo.'],
      ['Cierre', 'Contá los billetes y monedas. Si hay diferencia, consultá el historial y revisá los medios de pago.']
    ],
    example: 'Cierre de un turno con un retiro',
    steps: [
      ['Fondo inicial', 'Abrís con $20.000 de cambio.'],
      ['Actividad', 'Cobrás $72.000 en efectivo y $35.000 por transferencia. Retirás $12.000 para pagar un flete.'],
      ['Arqueo', 'Esperás contar $80.000. Si encontrás $78.000, revisá la diferencia de $2.000 antes de cerrar.']
    ],
    screens: [sales, reports],
    faq: [
      ['¿Dónde reviso un turno anterior?', 'Consultá el historial de caja y contrastalo con las ventas del período.'],
      ['¿El cierre muestra la ganancia?', 'El arqueo sirve para controlar efectivo. Para estimar rentabilidad necesitás considerar costos y gastos.']
    ],
    demo: 'Hagamos un cierre con los movimientos de tu turno',
    related: ['punto-de-venta', 'cuentas-corrientes']
  },
  'cuentas-corrientes': {
    heading: 'Sistema de cuentas corrientes para comercios',
    title: 'Sistema de cuentas corrientes para comercios | Tiendubi',
    description: 'Consultá la deuda de cada cliente, registrá pagos parciales y revisá el detalle de ventas y cobranzas antes de volver a entregar.',
    pitch: 'Consultá la deuda de cada cliente, registrá pagos parciales y revisá el detalle de ventas y cobranzas antes de volver a entregar.',
    problem: '¿Qué ventas y pagos explican el saldo?',
    features: [
      ['Venta a crédito', 'Identificá al cliente de la distribuidora y registrá el importe que queda pendiente al entregar.'],
      ['Cobranza', 'Cuando recibas un pago a cuenta, registralo en la cuenta del cliente y comprobá el saldo resultante.'],
      ['Resumen', 'Consultá los movimientos con el comprador para distinguir compras recientes y pagos anteriores.']
    ],
    example: 'Un mayorista cobra en dos fechas',
    steps: [
      ['Entrega', 'Un almacén recibe mercadería por $150.000 a cuenta. Su saldo anterior era cero.'],
      ['Primer pago', 'El viernes transfiere $90.000. Después de verificar el ingreso, registrá el pago. Quedan $60.000.'],
      ['Cancelación', 'El lunes recibís $60.000 en efectivo. Registrá el cobro y comprobá que el saldo volvió a cero.']
    ],
    screens: [sales, reports],
    faq: [
      ['¿Tengo que volver a cargar la venta al cobrar?', 'Registrá el pago sobre la cuenta existente. Una segunda venta duplicaría la operación.'],
      ['¿Cómo reviso un reclamo por saldo?', 'Buscá los movimientos de la cuenta y compará fechas e importes con los comprobantes del cliente.']
    ],
    demo: 'Sigamos una deuda desde la entrega hasta el último pago',
    related: ['gestion-de-pedidos', 'control-de-caja']
  },
  'listas-de-precios': {
    heading: 'Sistema de listas de precios mayoristas y minoristas',
    title: 'Sistema de listas de precios mayoristas y minoristas | Tiendubi',
    description: 'Definí recargos sobre el costo y ajustá productos puntuales para vender el mismo artículo al público y a revendedores.',
    pitch: 'Definí recargos sobre el costo y ajustá productos puntuales para vender el mismo artículo al público y a revendedores.',
    problem: '¿Cómo cotizar por canal sin duplicar el producto?',
    features: [
      ['Base de cálculo', 'En una vinoteca, revisá el costo por botella antes de calcular los precios de cada canal.'],
      ['Reglas', 'Configurá una lista para mostrador y otra para reventa. Revisá los artículos que necesitan un precio particular.'],
      ['Aplicación', 'Elegí la lista correspondiente al tomar el pedido y comprobá el precio unitario antes de cerrar la operación.']
    ],
    example: 'Dos precios para una botella que cuesta $6.000',
    steps: [
      ['Mostrador', 'Un recargo del 50 % suma $3.000 al costo. El precio al público queda en $9.000.'],
      ['Reventa', 'Con un recargo del 25 %, la misma botella queda en $7.500 para el revendedor.'],
      ['Cotización', 'Para doce botellas a precio de reventa, verificá que el pedido sume $90.000 sin otros cargos.']
    ],
    screens: [prices, pos],
    faq: [
      ['¿Un recargo del 25 % deja un margen del 25 %?', 'En el ejemplo ganás $1.500 sobre un precio de $7.500 antes de gastos. Eso representa el 20 % de la venta.'],
      ['¿Quién puede cambiar los precios?', 'La gestión de listas requiere permisos. Revisá el acceso de cada usuario antes de delegar cambios.']
    ],
    demo: 'Comparemos dos listas con el costo de un producto',
    related: ['gestion-de-pedidos', 'punto-de-venta']
  },
  'gestion-de-pedidos': {
    heading: 'Sistema de gestión de pedidos',
    title: 'Sistema de gestión de pedidos | Tiendubi',
    description: 'Tomá pedidos desde el celular, revisá la lista del cliente y convertí cada pedido en venta al entregar la mercadería.',
    pitch: 'Tomá pedidos desde el celular, revisá la lista del cliente y convertí cada pedido en venta al entregar la mercadería.',
    problem: '¿Cómo separar lo encargado de lo que ya entregaste?',
    features: [
      ['Toma del pedido', 'Durante el recorrido de una distribuidora, seleccioná al cliente y cargá productos y cantidades con su lista.'],
      ['Preparación', 'Consultá las existencias de la sucursal de despacho y contrastá el detalle con las cajas preparadas.'],
      ['Entrega', 'Al concretar la entrega, registrá la venta y el cobro. Si queda deuda, revisala en la cuenta del cliente.']
    ],
    example: 'De la visita del preventista al cobro',
    steps: [
      ['Lunes', 'Un almacén encarga cinco cajas de agua a $9.000 cada una. Cargá el pedido por $45.000.'],
      ['Martes', 'Verificá las cinco cajas antes de salir. En el local, confirmá la entrega y convertí el pedido en venta.'],
      ['Cobranza', 'El almacenero paga $30.000. Registrá el cobro y verificá los $15.000 pendientes.']
    ],
    screens: [pos, sales],
    faq: [
      ['¿Puedo tomar el pedido fuera del local?', 'Sí, desde el navegador del celular con conexión a internet.'],
      ['¿El cliente compra desde el catálogo QR?', 'El QR permite consultar precios. La carga del pedido la realiza el equipo comercial.']
    ],
    demo: 'Recorramos un pedido desde el celular hasta el despacho',
    related: ['listas-de-precios', 'cuentas-corrientes']
  }
};
