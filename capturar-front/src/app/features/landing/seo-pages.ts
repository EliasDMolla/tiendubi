export const sectorNames = {
  distribuidoras: 'Distribuidoras de bebidas',
  mayoristas: 'Mayoristas',
  kioscos: 'Kioscos y almacenes',
  ferreterias: 'Ferreterías',
  'bazares': 'Bazares',
  'pet-shops': 'Pet shops',
  'tiendas-de-ropa': 'Tiendas de ropa',
  'dieteticas': 'Dietéticas',
  'vinotecas': 'Vinotecas'
} as const;

export const featureNames = {
  'punto-de-venta': 'Punto de venta',
  'control-de-stock': 'Control de stock',
  'control-de-caja': 'Control de caja',
  'cuentas-corrientes': 'Cuentas corrientes',
  'listas-de-precios': 'Listas de precios',
  'gestion-de-pedidos': 'Gestión de pedidos'
} as const;

export const pageNames = {
  ...sectorNames, ...featureNames
} as const;

export type Sector = keyof typeof pageNames;
export const sectors = Object.keys(pageNames) as Sector[];

export const origin = 'https://tiendubi.com';

function page(route: string, title: string, description: string) {
  const path = '/' + (route ? route + '/' : '');
  return { route, path, url: origin + path, title, description, indexable: true, prerender: true };
}

export const home = page('',
  'Tiendubi | Sistemas de gestión y ventas online para negocios',
  'Soluciones para gestionar comercios, controlar ventas y stock, administrar finanzas y alquileres, vender online y digitalizar tu empresa.'
);

export const sales = page('ventas-online',
  'Vendé por Instagram y WhatsApp con Mercado Pago | Tiendubi',
  'Cobrá con Mercado Pago, recibí reservas y entregá productos digitales desde un link para Instagram y WhatsApp.'
);

export const business = page('soluciones/empresas',
  'Software a medida y automatización para empresas | Tiendubi',
  'Desarrollamos sistemas web a medida para empresas en Argentina. Conectá pedidos, producción, logística y atención al cliente. Solicitá una propuesta.'
);

export const shop = page('comercios',
  'Sistema de Gestión para Comercios | Stock, Ventas y Caja | Tiendubi',
  'Controlá ventas, stock, caja, pedidos y ganancias desde tu computadora o celular. Conocé el sistema online para comercios y distribuidoras en Argentina.'
);

export const sectorPages = {
  distribuidoras: page(shop.route + '/distribuidoras',
    'Software para distribuidoras de bebidas | Tiendubi',
    'Tomá pedidos desde el celular, controlá cajones y botellas retornables por cliente y registrá las cobranzas de tu distribuidora de bebidas en Argentina.'
  ),
  mayoristas: page(shop.route + '/mayoristas',
    'Software de gestión mayorista y listas de precios | Tiendubi',
    'Gestioná ventas por volumen, precios mayoristas y minoristas, cobros parciales y compras a proveedores. Consultá el saldo de cada cliente antes de despachar.'
  ),
  kioscos: page(shop.route + '/kioscos',
    'Sistema de stock y ventas para kioscos y almacenes | Tiendubi',
    'Cobrá con código de barras, combiná medios de pago y controlá la caja de tu kiosco o almacén. Revisá el stock y las ganancias estimadas del día.'
  ),
  ferreterias: page(shop.route + '/ferreterias',
    'Software para ferreterías | Stock, costos y ventas | Tiendubi',
    'Organizá herramientas, tornillos y materiales por categoría y código. Controlá stock, costos de reposición y cuentas corrientes en tu ferretería.'
  ),
  'bazares': page(shop.route + '/bazares',
    'Sistema de gestión para bazares | Tiendubi',
    'Distinguí modelos, medidas y juegos de vajilla por código. Consultá cuántas piezas quedan en cada local antes de ofrecer un juego completo.'
  ),
  'pet-shops': page(shop.route + '/pet-shops',
    'Software de gestión para pet shops | Tiendubi',
    'Separá el alimento por marca, fórmula y peso. Revisá qué bolsas se vendieron y cuáles quedan para atender pedidos de clientes habituales.'
  ),
  'tiendas-de-ropa': page(shop.route + '/tiendas-de-ropa',
    'Sistema de gestión para tiendas de ropa | Tiendubi',
    'Consultá dónde queda un talle y registrá la venta del color correcto. Cada combinación se carga como producto con su propio código.'
  ),
  'dieteticas': page(shop.route + '/dieteticas',
    'Software de gestión para dietéticas | Tiendubi',
    'Organizá paquetes de distinto peso y revisá el precio de cada presentación cuando cambia el costo de frutos secos, semillas o cereales.'
  ),
  'vinotecas': page(shop.route + '/vinotecas',
    'Sistema de gestión para vinotecas | Tiendubi',
    'Buscá vinos por etiqueta y cosecha, verificá las botellas disponibles y cotizá pedidos de restaurantes con una lista propia.'
  ),
  'punto-de-venta': page(shop.route + '/punto-de-venta',
    'Sistema de punto de venta | Tiendubi',
    'Buscá productos por código, armá el carrito y registrá cómo te pagaron. Al confirmar la venta se actualizan las existencias.'
  ),
  'control-de-stock': page(shop.route + '/control-de-stock',
    'Software de control de stock | Tiendubi',
    'Consultá existencias por producto y sucursal, registrá entradas y revisá las ventas antes de reponer mercadería.'
  ),
  'control-de-caja': page(shop.route + '/control-de-caja',
    'Sistema de control de caja para comercios | Tiendubi',
    'Abrí el turno con el cambio disponible, registrá ingresos y retiros y compará el efectivo contado con los movimientos de caja.'
  ),
  'cuentas-corrientes': page(shop.route + '/cuentas-corrientes',
    'Sistema de cuentas corrientes para comercios | Tiendubi',
    'Consultá la deuda de cada cliente, registrá pagos parciales y revisá el detalle de ventas y cobranzas antes de volver a entregar.'
  ),
  'listas-de-precios': page(shop.route + '/listas-de-precios',
    'Sistema de listas de precios mayoristas y minoristas | Tiendubi',
    'Definí recargos sobre el costo y ajustá productos puntuales para vender el mismo artículo al público y a revendedores.'
  ),
  'gestion-de-pedidos': page(shop.route + '/gestion-de-pedidos',
    'Sistema de gestión de pedidos | Tiendubi',
    'Tomá pedidos desde el celular, revisá la lista del cliente y convertí cada pedido en venta al entregar la mercadería.'
  ),
} satisfies Record<Sector, ReturnType<typeof page>>;

export const seoPages = [home, sales, shop, ...sectors.map(id => sectorPages[id]), business];

export function canonicalUrl(input: string): string {
  const url = new URL(input, origin);
  if (!['tiendubi.com', 'www.tiendubi.com'].includes(url.host) || !/^https?:$/.test(url.protocol))
    throw new Error('External URL: ' + input);
  const route = url.pathname.split('/').filter(Boolean).join('/');
  const match = seoPages.find(entry => entry.route === route);
  if (!match) throw new Error('Unknown SEO page: ' + input);
  return match.url;
}
