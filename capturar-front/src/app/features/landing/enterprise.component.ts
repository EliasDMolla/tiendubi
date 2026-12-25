import { afterNextRender, Component, signal } from '@angular/core';
import { LucideIconDirective } from '../../core/icons/lucide-icon.directive';
import { brand } from './brand.config';
import { LandingFaqComponent } from './landing-faq.component';
import { LandingActionDirective } from './landing-action.directive';
import { useLandingSeo } from './landing-seo';

@Component({
  selector: 'app-enterprise',
  imports: [LucideIconDirective, LandingFaqComponent, LandingActionDirective],
  host: { 'data-product': 'empresas' },
  templateUrl: './enterprise.component.html',
  styleUrls: ['./commerce.component.css', './enterprise.component.css']
})
export class EnterpriseComponent {
  readonly path = '/soluciones/empresas';
  readonly sectionPath = signal(this.path);
  readonly whatsapp = brand.whatsapp + '?text=' + encodeURIComponent(
    '¡Hola! Vi Tiendubi Empresas y quiero conversar sobre un sistema a medida para mi negocio.'
  );
  readonly stages = [
    ['Pedido', 'shopping-bag', 'Mariana', 'Confirmar medidas y color con el cliente', 'Ventas', 'Preparar orden de trabajo'],
    ['Producción', 'settings', 'Lucas', 'Cortar y ensamblar las piezas del pedido', 'Taller', 'Revisar terminaciones'],
    ['Entrega', 'package-check', 'Carla', 'Coordinar el horario con el cliente', 'Logística', 'Registrar comprobante de entrega']
  ];
  stage = 1;
  readonly solutions = [
    ['shopping-bag', 'Pedidos', 'Reuní las ventas de distintos canales con sus productos, observaciones y fechas de entrega.'],
    ['settings', 'Producción', 'Asigná responsables y seguí qué falta fabricar, preparar o despachar.'],
    ['users', 'Clientes', 'Consultá presupuestos, conversaciones y compras anteriores antes de responder.'],
    ['package-check', 'Logística', 'Organizá recorridos, etiquetas, transportistas y comprobantes de entrega.'],
    ['zap', 'Automatizaciones', 'Generá una orden de trabajo al confirmar un pedido y avisale al equipo.'],
    ['link-2', 'Integraciones', 'Conectá la tienda, el sistema de gestión y las herramientas internas de tu empresa.'],
    ['brain', 'Inteligencia artificial', 'Extraé datos de documentos o clasificá consultas para que tu equipo las revise.'],
    ['layout-dashboard', 'Reportes', 'Detectá atrasos por área y compará ventas, entregas y tiempos de preparación.']
  ];
  readonly channels = [
    ['whatsapp', 'WhatsApp Business', 'Avisarle al cliente cuando su pedido está listo para retirar.'],
    ['instagram', 'Instagram', 'Derivar consultas de tu cuenta profesional al equipo de ventas.'],
    ['mercadolibre', 'Mercado Libre', 'Incorporar ventas y seguir los cambios de estado de cada pedido.'],
    ['telegram', 'Telegram', 'Notificar al equipo de depósito cuando entra una orden urgente.']
  ];
  readonly activities = [
    ['Fabricantes y talleres', 'Una orden acompaña a cada mueble desde el presupuesto hasta la instalación. El taller ve las medidas aprobadas y ventas puede consultar el avance sin interrumpir la producción.'],
    ['Distribuidoras y mayoristas', 'Los vendedores cargan pedidos, el depósito prepara cada entrega y administración consulta las cobranzas pendientes al terminar el reparto.'],
    ['Tiendas online', 'El equipo agrupa ventas de varios canales, prepara paquetes y comparte el seguimiento con cada comprador.'],
    ['Empresas de servicios', 'Una solicitud pasa a presupuesto, se asigna a un técnico y se cierra con un informe del trabajo realizado.'],
    ['Otras operaciones', 'Si tu circuito depende de varias planillas, podemos identificar los datos que se cargan dos veces y diseñar un flujo compartido.']
  ];
  readonly steps = [
    ['Relevamiento', 'Recorremos un caso real con quienes hacen el trabajo y detectamos dónde se pierde tiempo.'],
    ['Propuesta', 'Definimos qué resolver primero, qué queda para después, los costos y los plazos.'],
    ['Desarrollo', 'Te mostramos avances funcionales para que el equipo los pruebe con situaciones habituales.'],
    ['Puesta en marcha', 'Configuramos la plataforma y acompañamos a las personas que van a usarla.'],
    ['Mantenimiento', 'Acordamos el soporte y evaluamos nuevas etapas a medida que cambia la operación.']
  ];
  readonly tools = ['Excel o Google Sheets', 'WhatsApp', 'Mercado Libre', 'Sistema de gestión', 'Tienda online', 'Otras'];
  readonly faq: [string, string][] = [
    ['¿Cómo adaptan el sistema a mi empresa?', 'Partimos de un proceso concreto, como preparar un pedido. Definimos qué información necesita cada persona, qué decisiones toma y qué excepciones hay que contemplar.'],
    ['¿Puedo seguir usando mis herramientas?', 'Evaluamos los permisos, las opciones de intercambio de datos y las API disponibles antes de incluir una integración en la propuesta.'],
    ['¿Cuánto cuesta el desarrollo?', 'Cotizamos la implementación según las funciones, los usuarios y las conexiones necesarias. El servicio mensual se detalla por separado.'],
    ['¿Cuánto demora?', 'Después del relevamiento acordamos un cronograma por etapas y definimos qué tiene que estar disponible en la primera entrega.'],
    ['¿Puedo usarlo desde el celular?', 'Trabajamos con plataformas web. Identificamos qué tareas necesitás realizar desde el celular y cuáles se hacen desde una computadora.'],
    ['¿Incluye mantenimiento?', 'El servicio mensual contempla alojamiento, mantenimiento correctivo y soporte según el alcance acordado.'],
    ['¿Puedo agregar funciones más adelante?', 'Sí. Evaluamos cada ampliación y te presentamos su alcance y presupuesto antes de desarrollarla.'],
    ['¿Qué diferencia hay entre Comercio y Empresas?', 'Comercio es un sistema disponible para gestionar ventas, stock y caja. Empresas es un servicio de desarrollo a medida para procesos e integraciones particulares.']
  ];
  menuOpen = false;
  sending = false;
  sent = false;
  message = '';
  private openedAt = Date.now();

  constructor() {
    const url = new URL(this.path, brand.url).href;
    const description = 'Desarrollamos sistemas web a medida para empresas en Argentina. Conectá pedidos, producción, logística y atención al cliente. Solicitá una propuesta.';
    useLandingSeo({
      url, description, title: 'Software a medida y automatización para empresas | Tiendubi',
      image: { url: brand.url + 'empresas.webp', width: 1200, height: 800, type: 'image/webp', alt: 'Equipo de taller revisando una orden de trabajo en una tablet' },
      schema: {
        '@context': 'https://schema.org', '@type': 'Service', name: 'Tiendubi Empresas',
        serviceType: 'Desarrollo de software a medida', url, description, areaServed: brand.serviceArea,
        provider: { '@type': 'Organization', name: brand.name, url: brand.url }
      }
    });
    afterNextRender(() => {
      this.sectionPath.set(location.pathname + location.search);
      this.openedAt = Date.now();
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    });
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  async submit(form: HTMLFormElement) {
    if (this.sending || this.sent || !form.reportValidity()) return;
    const fields = new FormData(form);
    const params = new URLSearchParams(location.search);
    const payload = {
      ...Object.fromEntries(fields.entries()),
      teamSize: fields.get('teamSize') || null,
      currentTools: fields.getAll('currentTools').join(', ') || null,
      source: params.get('utm_source') || 'tiendubi',
      medium: params.get('utm_medium') || 'web',
      campaign: params.get('utm_campaign'), referralCode: params.get('ref'),
      formElapsedMs: Date.now() - this.openedAt
    };
    this.sending = true;
    this.message = '';
    try {
      const response = await fetch('/api/enterprise-leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), credentials: 'omit', signal: AbortSignal.timeout(20000)
      });
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) throw new Error();
      const result = await response.json();
      if (result.success === false) throw new Error();
      this.sent = true;
      this.message = 'Recibimos tu consulta. Te vamos a contactar para conversar sobre tu proyecto.';
      form.reset();
    } catch {
      this.message = 'No pudimos confirmar el envío. Podés volver a intentarlo o escribirnos por WhatsApp.';
    } finally {
      this.sending = false;
    }
  }
}
