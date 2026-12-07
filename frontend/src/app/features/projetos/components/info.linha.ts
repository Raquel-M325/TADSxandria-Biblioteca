import { Component, input } from '@angular/core';

/** Linha de tabela do painel: rótulo à esquerda, divisória vertical e valor à direita. */
@Component({
  selector: 'app-info-linha',
  host: { class: 'grid grid-cols-12 border-t border-divider' },
  template: `
    <span class="col-span-5 flex items-center gap-3 px-6 py-4 font-semibold text-black text-sm">
      <i [class]="icone()" class="text-xl text-positive" aria-hidden="true"></i>
      {{ rotulo() }}
    </span>
    <div class="col-span-7 flex flex-wrap items-center gap-2 border-l border-divider px-6 py-4 text-sm">
      <ng-content />
    </div>
  `,
})
export class InfoLinha {
  readonly icone = input.required<string>();
  readonly rotulo = input.required<string>();
}
