/**
 * Configuración central de marca y soluciones de Tiendubi.
 *
 * Concentra la identidad de marca, los metadatos por defecto y los datos de las
 * soluciones para facilitar una futura migración de productos de OrdenApp sin
 * rehacer la estructura SEO (ver docs/features/003).
 */
export const brand = {
  name: 'Tiendubi',
  url: 'https://tiendubi.com/',
  logo: 'https://tiendubi.com/tiendubi-icon.svg',
  ogImage: 'https://tiendubi.com/tiendubi-og.png',
  language: 'es-AR',
  locale: 'es_AR',
  serviceArea: 'Argentina',
  whatsapp: 'https://wa.me/5493517734881',
  phoneDisplay: '+54 9 351 773-4881',
  phone: '+5493517734881',
  developer: 'Techargy',
  homeTitle: 'Tiendubi | Sistemas de gestión y ventas online para negocios',
  homeDescription:
    'Soluciones para gestionar comercios, controlar ventas y stock, administrar finanzas y alquileres, vender online y digitalizar tu empresa.'
} as const;

export const ordenApp = {
  name: 'OrdenApp',
  url: 'https://ordenapp.ar/'
} as const;

export interface ProductSolution {
  key: string;
  heading: string;
  icon: string;
  href: string;
  external: boolean;
  provider: 'Tiendubi' | 'OrdenApp';
  detail: string;
  benefits: readonly string[];
  audience: string;
  cta: string;
}

export const productSolutions: readonly ProductSolution[] = [
  {
    key: 'comercios',
    heading: 'Sistema de gestión para comercios',
    icon: 'store',
    href: '/comercios',
    external: false,
    provider: 'Tiendubi',
    detail:
      'Controlá ventas, stock y caja. Organizá pedidos, gestioná proveedores y consultá tus ganancias desde tu computadora o celular.',
    benefits: ['Punto de venta', 'Stock y listas de precios', 'Cuentas corrientes y reportes'],
    audience: 'Comercios, distribuidoras y locales con ventas diarias.',
    cta: 'Probá Comercio gratis por 7 días'
  },
  {
    key: 'finanzas',
    heading: 'Software de gestión financiera',
    icon: 'wallet',
    href: 'https://ordenapp.ar/finanzas',
    external: true,
    provider: 'OrdenApp',
    detail:
      'Registrá ingresos y gastos, armá presupuestos y llevá tus cuentas corrientes para saber en qué situación está tu negocio.',
    benefits: ['Ingresos y gastos', 'Presupuestos', 'Cuentas corrientes'],
    audience: 'Profesionales y negocios que necesitan ordenar sus finanzas.',
    cta: 'Ver software financiero en OrdenApp'
  },
  {
    key: 'inmobiliaria',
    heading: 'Sistema de gestión inmobiliaria',
    icon: 'building-2',
    href: 'https://ordenapp.ar/inmobiliaria',
    external: true,
    provider: 'OrdenApp',
    detail:
      'Administrá propiedades, seguí los vencimientos de contratos y controlá el cobro de alquileres.',
    benefits: ['Propiedades', 'Contratos y vencimientos', 'Cobro de alquileres'],
    audience: 'Administradores e inmobiliarias que gestionan alquileres.',
    cta: 'Ver sistema inmobiliario en OrdenApp'
  },
  {
    key: 'ventas-online',
    heading: 'Plataforma de ventas online',
    icon: 'shopping-bag',
    href: '/ventas-online',
    external: false,
    provider: 'Tiendubi',
    detail:
      'Vendé productos digitales y servicios, recibí reservas y cobrá con Mercado Pago desde un solo link para Instagram y WhatsApp.',
    benefits: ['Cobros con Mercado Pago', 'Reservas y turnos', 'Entrega automática de archivos'],
    audience: 'Creadores, profesionales y emprendedores que venden por Instagram o WhatsApp.',
    cta: 'Ver ventas online de Tiendubi'
  },
  {
    key: 'empresas',
    heading: 'Desarrollo de software para empresas',
    icon: 'code-2',
    href: 'https://ordenapp.ar/empresas',
    external: true,
    provider: 'OrdenApp',
    detail:
      'Automatizá tareas repetitivas y conectá las herramientas de tu equipo con software a medida.',
    benefits: ['Software a medida', 'Automatizaciones', 'Integraciones'],
    audience: 'Empresas con procesos particulares o tareas repetitivas.',
    cta: 'Ver desarrollo para empresas en OrdenApp'
  }
] as const;
