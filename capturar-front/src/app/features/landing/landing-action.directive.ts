import { landingContext } from './landing-attribution';
import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[landingAction]',
  host: { '(click)': 'track()' }
})
export class LandingActionDirective {
  readonly landingAction = input.required<'trial' | 'login' | 'demo' | 'contact' | 'video' | 'plans'>();
  readonly placement = input.required<string>();
  private readonly element = inject(ElementRef<HTMLElement>);

  track(): void {
    const target = this.element.nativeElement;
    const destination = (target as HTMLAnchorElement).hostname;
    // Local signal only. A consent-aware consumer decides whether to forward it.
    target.dispatchEvent(new CustomEvent('tiendubi:landing-click', {
      bubbles: true,
      detail: {
        ...landingContext(target),
        destination,
        channel: destination === 'wa.me' ? 'whatsapp' : undefined,
        action: this.landingAction(),
        placement: this.placement()
      }
    }));
  }
}
