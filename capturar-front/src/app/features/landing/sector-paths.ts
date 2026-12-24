export const sectorNames = {
  distribuidoras: 'Distribuidoras de bebidas',
  mayoristas: 'Mayoristas',
  kioscos: 'Kioscos y almacenes',
  ferreterias: 'Ferreterías'
} as const;

export type Sector = keyof typeof sectorNames;
export const sectors = Object.keys(sectorNames) as Sector[];
