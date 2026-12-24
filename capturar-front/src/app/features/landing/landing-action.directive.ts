import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[landingAction]',
  host: { '(click)': 'track()' }
})
export class LandingActionDirective {
  readonly landingAction = input.required<'trial' | 'login' | 'demo' | 'contact' | 'video'>();
  readonly placement = input.required<string>();
  private readonly element = inject(ElementRef<HTMLElement>);

  track(): void {
    const target = this.element.nativeElement;
    const sector = target.closest('[data-sector]')?.getAttribute('data-sector');
    // Local signal only. A consent-aware consumer decides whether to forward it.
    target.dispatchEvent(new CustomEvent('tiendubi:landing-click', {
      bubbles: true,
      detail: {
        product: target.closest('[data-product]')?.getAttribute('data-product'),
        ...(sector ? { sector, path: location.pathname, destination: (target as HTMLAnchorElement).hostname } : {}),
        action: this.landingAction(),
        placement: this.placement()
      }
    }));
  }
}
