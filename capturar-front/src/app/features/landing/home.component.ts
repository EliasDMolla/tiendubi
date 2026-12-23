import { Component, DOCUMENT, inject, OnDestroy } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LucideIconDirective } from '../../core/icons/lucide-icon.directive';

@Component({
  selector: 'app-home',
  imports: [LucideIconDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnDestroy {
  readonly whatsappUrl = 'https://wa.me/5493517734881?text=' + encodeURIComponent(
    '¡Hola! Estoy interesado en Tiendubi y me gustaría recibir más información.'
  );

  readonly products = [
    { name: 'Comercio', icon: 'store', external: false,
      href: '/comercios',
      detail: 'Controlá ventas, stock y caja. Organizá pedidos, gestioná proveedores y consultá tus ganancias.' },
    { name: 'Finanzas', icon: 'wallet', external: true,
      href: 'https://ordenapp.ar/finanzas',
      detail: 'Registrá ingresos y gastos, armá presupuestos y llevá tus cuentas corrientes.' },
    { name: 'Inmobiliaria', icon: 'building-2', external: true,
      href: 'https://ordenapp.ar/inmobiliaria',
      detail: 'Administrá propiedades, seguí los vencimientos de contratos y controlá el cobro de alquileres.' },
    { name: 'Ventas online', icon: 'shopping-bag', external: false,
      href: '/ventas-online',
      detail: 'Vendé productos digitales y servicios, recibí reservas y cobrá con Mercado Pago desde un solo link.' },
    { name: 'Empresas', icon: 'code-2', external: true,
      href: 'https://ordenapp.ar/empresas',
      detail: 'Automatizá tareas repetitivas y conectá las herramientas de tu equipo con software a medida.' }
  ];

  private readonly head = inject(DOCUMENT).head;

  constructor() {
    const title = 'Tiendubi | Soluciones para negocios y profesionales';
    const description = 'Gestioná tu comercio, finanzas e inmobiliaria, vendé online o buscá software a medida para tu empresa con Tiendubi y OrdenApp.';
    const meta = inject(Meta);
    inject(Title).setTitle(title);
    meta.updateTag({ name: 'description', content: description });
    meta.updateTag({ property: 'og:title', content: title });
    meta.updateTag({ property: 'og:description', content: description });
    meta.updateTag({ property: 'og:url', content: 'https://tiendubi.com/' });
    meta.updateTag({ name: 'twitter:title', content: title });
    meta.updateTag({ name: 'twitter:description', content: description });
    const link = this.head.querySelector('link[rel="canonical"]') ?? this.head.ownerDocument.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', 'https://tiendubi.com/');
    this.head.appendChild(link);
  }

  ngOnDestroy(): void {
    this.head.querySelector('link[rel="canonical"]')?.remove();
  }
}
