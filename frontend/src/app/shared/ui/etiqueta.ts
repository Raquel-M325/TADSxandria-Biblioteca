import { Component } from '@angular/core';

/**
 * Etiqueta em formato de tag: lado esquerdo reto e lado direito em ponta.
 * Fundo roxo bem claro e sem borda. O conteúdo é livre (ícone, texto...).
 *
 * <app-etiqueta><img src="..." alt="" class="size-4" /> Python</app-etiqueta>
 */
@Component({
  selector: 'app-etiqueta',
  host: {
    class: 'inline-flex items-center gap-2 bg-primary-100 py-1 pr-5 pl-2 text-xs font-medium text-primary-600',
  },
  styles: `
    :host {
      clip-path: polygon(
        0 0,
        calc(100% - var(--spacing) * 3) 0,
        100% 50%,
        calc(100% - var(--spacing) * 3) 100%,
        0 100%
      );
    }
  `,
  template: `<ng-content />`,
})
export class Etiqueta {}
