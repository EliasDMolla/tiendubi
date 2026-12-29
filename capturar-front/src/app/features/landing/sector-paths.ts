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
