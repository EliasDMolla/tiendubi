import { Component, input } from '@angular/core';

@Component({
  selector: 'app-landing-faq',
  template: `
    @for (question of questions(); track question[0]) {
      <details>
        <summary>{{ question[0] }}</summary>
        <p>{{ question[1] }}</p>
      </details>
    }
  `,
  styles: `
    details { border-bottom: 1px solid var(--border, #dce4ec); }
    summary { cursor: pointer; padding: 18px 0; font-weight: 700; }
    summary:focus-visible { outline: 3px solid #2456cf; outline-offset: 3px; }
    p { color: #526174; max-width: 68ch; margin-bottom: 20px; }
  `
})
export class LandingFaqComponent {
  readonly questions = input.required<readonly (readonly [string, string])[]>();
}
