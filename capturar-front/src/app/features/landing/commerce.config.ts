const system = 'https://ordenapp.ar/admin/auth';
const whatsapp = 'https://wa.me/5493517734881';

export const commerce = {
  url: 'https://tiendubi.com/comercios',
  login: system + '/login?mode=commerce',
  trial: system + '/register?mode=commerce',
  monthlyPrice: 9999,
  contact(message: string): string {
    return whatsapp + '?text=' + encodeURIComponent('¡Hola! Vi Comercio en Tiendubi. ' + message);
  }
} as const;
