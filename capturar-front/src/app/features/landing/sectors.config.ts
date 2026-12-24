import { Sector } from './sector-paths';
import { commerce } from './commerce.config';

type Pair = readonly [string, string];
interface SectorPage {
  title: string;
  description: string;
  alt: string;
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
      ['¿Puedo tomar pedidos fuera del depósito?', 'Sí. Abrí OrdenApp en el navegador del celular con acceso a internet y cargá el pedido para el cliente.'],
      ['¿Qué pasa si me devuelven las botellas otro día?', 'Registrá la devolución cuando recibas las botellas. El saldo de envases se lleva por cliente, independientemente del pago de la venta.'],
      ['¿Cómo organizo el despacho desde varias sucursales?', 'Revisá las existencias por sucursal antes de preparar el reparto. Si trabajás con varios depósitos, consultanos por la configuración para tu equipo.']
    ],
    demo: 'Veamos cómo cargar un pedido y registrar la devolución de envases.'
  },
  mayoristas: {
    title: 'Software de gestión mayorista y listas de precios | Tiendubi',
    description: 'Gestioná ventas por volumen, precios mayoristas y minoristas, cobros parciales y compras a proveedores. Consultá el saldo de cada cliente antes de despachar.',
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
  }
};
