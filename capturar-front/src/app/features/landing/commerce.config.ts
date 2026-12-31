import { shop } from './seo-pages';
const system = 'https://ordenapp.ar/admin/auth';
const whatsapp = 'https://wa.me/5493517734881';

export const commerce = {
  screens: [
    ['punto-de-venta', 'Punto de venta', 'Buscá productos, elegí una lista de precios y combiná medios de pago.'],
    ['historial-ventas', 'Historial de ventas', 'Revisá los importes, las ganancias estimadas y los cobros pendientes.'],
    ['productos', 'Productos y stock', 'Consultá las existencias por sucursal y registrá compras y ajustes.'],
    ['listas-de-precios', 'Listas de precios', 'Definí recargos sobre el costo y excepciones para mayoristas y minoristas.'],
    ['dashboard', 'Reportes', 'Compará ingresos, costos y ganancias estimadas del período.'],
    ['cuenta-publica', 'Consulta pública', 'Compartí fotos, nombres y precios por enlace o QR sin mostrar costos, stock ni proveedores.']
  ],
  url: shop.url,
  login: system + '/login?mode=commerce',
  trial: system + '/register?mode=commerce',
  monthlyPrice: 14999,
  contact(message: string): string {
    return whatsapp + '?text=' + encodeURIComponent('¡Hola! Vi Comercio en Tiendubi. ' + message);
  }
} as const;
