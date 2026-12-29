import { sectorNames, featureNames } from './sector-paths';
import { afterNextRender, Component, DOCUMENT, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { commerce } from './commerce.config';
import { LandingActionDirective } from './landing-action.directive';
import { useLandingSeo } from './landing-seo';
import { LandingFaqComponent } from './landing-faq.component';
import { LucideIconDirective } from '../../core/icons/lucide-icon.directive';

@Component({
  selector: 'app-commerce',
  imports: [LucideIconDirective, LandingActionDirective, LandingFaqComponent],
  host: { 'data-product': 'comercios' },
  templateUrl: './commerce.component.html',
  styleUrl: './commerce.component.css'
})
export class CommerceComponent {
  menuOpen = false;
  readonly links = commerce;
  readonly price = '$' + commerce.monthlyPrice.toLocaleString('es-AR') + ' ARS/mes';
  readonly demo = commerce.contact('Quiero coordinar una demostración de Tiendubi Comercio.');
  readonly screens = commerce.screens;
  selected: (typeof commerce.screens)[number] = this.screens[0];
  readonly stories = [
    { screen: this.screens[2], title: '¿Qué tenés que reponer antes del fin de semana?' },
    { screen: this.screens[3], title: 'Un mismo producto, dos precios según el cliente.' },
    { screen: this.screens[4], title: '¿Qué te quedó después de cubrir el costo?' }
  ];
  readonly testimonials: readonly { quote: string; author: string; business: string }[] = [];
  readonly featureNames = featureNames;
  readonly features = [
    ['shopping-cart', 'Ventas y caja', 'Separá lo cobrado en efectivo de los pagos con otros medios y las ventas a crédito al cerrar el turno.', ['punto-de-venta', 'control-de-caja']],
    ['package', 'Productos y stock', 'Antes de comprar, buscá el artículo por código y revisá las existencias de cada sucursal.', ['control-de-stock']],
    ['file-text', 'Listas de precios', 'Aplicá un recargo por lista y ajustá artículos puntuales sin rehacer todos los precios.', ['listas-de-precios']],
    ['wallet', 'Cuentas corrientes', 'Saldos, pagos parciales e historial por cliente.', ['cuentas-corrientes']],
    ['trending-up', 'Reportes', 'Ingresos, costos y ganancias estimadas.', []],
    ['repeat', 'Compras y pedidos', 'Registrá compras a proveedores y prepará los pedidos de tus clientes antes de la entrega.', ['gestion-de-pedidos']],
    ['users', 'Usuarios', 'Accesos para vendedores y administradores.', []],
    ['globe', 'Precios por QR', 'Catálogo de consulta sin compras ni pagos.', []]
  ] as const;
  readonly sectorPath = new Map<string, string>(Object.entries(sectorNames).map(([key, name]) => [name, key]));
  readonly sectors = [
    [sectorNames.distribuidoras, 'Tomá el pedido desde el celular con conexión a internet. Elegí la lista del cliente y revisá la mercadería en la sucursal que despacha. Al entregar, convertí el pedido en venta y registrá la cobranza. Consultá por separado el saldo en pesos y los cajones o botellas que faltan devolver.'],
    [sectorNames.mayoristas, 'Si un cliente compra por volumen y paga en dos entregas, aplicá su lista de precios al pedido. Registrá cada cobro en la cuenta corriente y consultá el saldo antes del próximo despacho.'],
    [sectorNames.kioscos, 'Buscá el precio en el mostrador, combiná medios de pago y compará el efectivo del turno con lo registrado en caja.'],
    [sectorNames.ferreterias, 'Distinguí tornillos de medidas similares por código. Revisá el último costo antes de cotizar y consultá al proveedor para reponer.'],
    [sectorNames.bazares, 'Buscá platos por medida y modelo. Consultá las unidades en cada sucursal antes de ofrecer un juego de ocho piezas.'],
    ['Vinotecas', 'Registrá cada etiqueta y cosecha con un código distinto. Consultá cuántas botellas quedan antes de confirmar una venta por caja.'],
    ['Tiendas de ropa', 'Si cargás cada talle y color con su propio código, podés revisar en qué sucursal queda la prenda que pide el cliente.'],
    ['Pet shops', 'Separá bolsas de alimento por marca y peso. Compará las unidades disponibles con las ventas para decidir qué presentaciones volver a pedir.'],
    ['Dietéticas', 'Identificá cada presentación de frutos secos como producto. Cuando cambie el costo de compra, revisá el precio de los paquetes afectados.'],
    ['Comercios minoristas', 'Al terminar el día, contrastá las ventas con los cobros y revisá qué artículos faltan en el local antes de abrir mañana.']
  ];
  readonly questions: [string, string][] = [
    ['¿Cuánto cuesta el sistema?', `El Plan Base cuesta ${this.price}. Incluye soporte y actualizaciones generales.`],
    ['¿Puedo controlar cuánto gano?', 'Los reportes permiten comparar ventas y costos. La ganancia estimada no incluye necesariamente todos los gastos de tu negocio.'],
    ['¿Cómo funciona la facturación electrónica con ARCA?', 'Tiendubi Comercio dispone de emisión fiscal para cuentas habilitadas. Depende del plan, la configuración fiscal y las condiciones de la cuenta. Consultá tu caso antes de contratar.'],
    ['¿Puedo usar un lector de códigos de barras?', 'Podés identificar productos por código. Si usás un lector de barras, consultanos por el modelo y probalo durante la demostración antes de depender de él.'],
    ['¿Puedo ingresar con mi cuenta de Tiendubi?', 'El sistema de gestión comercial online funciona en OrdenApp y requiere una cuenta independiente. Los accesos de esta página te llevan a su ingreso o registro.'],
    ['¿Necesito instalar algo?', 'Solo necesitás conexión a internet. Podés usarlo desde el navegador de la computadora, la tablet o el celular.'],
    ['¿Puedo importar una planilla de Excel?', 'No hay carga masiva ni actualización de productos desde Excel. Podés exportar reportes a Excel y pedirnos ayuda para organizar la carga inicial.'],
    ['¿El stock se descuenta al vender?', 'Sí. Cuando registrás una venta, se actualizan las cantidades disponibles.'],
    ['¿Puedo tener precios mayoristas y minoristas?', 'Sí. Podés definir recargos sobre el costo y ajustar productos puntuales.'],
    ['¿Puedo trabajar con empleados?', 'Sí. Asigná a cada persona un acceso de vendedor o administrador.'],
    ['¿Qué pasa al terminar los 7 días?', 'Vos decidís si querés continuar. La prueba no requiere tarjeta y no hay cobro automático.'],
    ['¿Puedo solicitar una demostración?', 'Sí. Escribinos por WhatsApp para coordinar una visita guiada por el sistema.'],
    ['¿Qué pasa si mi empresa necesita algo a medida?', 'Con la modalidad Business evaluamos tus procesos y te proponemos una configuración.'],
    ['¿Cómo recibo soporte?', 'Podés hablar con el equipo por WhatsApp o abrir un ticket desde tu cuenta.']
  ];

  closeMenu(): void {
    this.menuOpen = false;
  }

  constructor() {
    const route = inject(ActivatedRoute);
    const doc = inject(DOCUMENT);
    // A direct link can arrive before Angular renders the target section.
    afterNextRender(() => {
      const id = route.snapshot.fragment;
      if (id) doc.getElementById(id)?.scrollIntoView({ block: 'start' });
    });
    const title = 'Sistema de Gestión para Comercios | Stock, Ventas y Caja | Tiendubi';
    const description = 'Controlá ventas, stock, caja, pedidos y ganancias desde tu computadora o celular. Conocé el sistema online para comercios y distribuidoras en Argentina.';
    const image = {
      url: 'https://tiendubi.com/comercios-media/social.jpg',
      alt: 'Punto de venta de Tiendubi Comercio con productos, carrito y medios de cobro',
      width: 1200, height: 630, type: 'image/jpeg'
    };
    useLandingSeo({
      title, description, image, url: commerce.url,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'WebPage', url: commerce.url, name: title, description, inLanguage: 'es-AR',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Tiendubi', item: new URL('/', commerce.url).href },
            { '@type': 'ListItem', position: 2, name: 'Tiendubi Comercio', item: commerce.url }
          ]
        },
        mainEntity: {
          '@type': 'WebApplication', '@id': commerce.url + '#app', name: 'Tiendubi Comercio', image: image.url,
          applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
          offers: {
            '@type': 'Offer', name: 'Plan Base mensual', price: commerce.monthlyPrice,
            priceCurrency: 'ARS', url: commerce.url + '#precio'
          }
        }
      }
    });
  }
}
