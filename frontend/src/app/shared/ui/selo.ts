import { Component, computed, input } from '@angular/core';
import { Tag } from '@openng/optimus-ui/tag';

export type TamanhoSelo = 'sm' | 'lg';

const TAMANHOS: Record<TamanhoSelo, string> = {
  sm: 'gap-1 px-2 py-1 text-xs',
  lg: 'gap-2 px-4 py-2 text-lg',
};

/** Etiqueta com conteúdo livre (texto e/ou ícone). */
@Component({
  selector: 'app-selo',
  imports: [Tag],
  host: { class: 'inline-flex' },
  template: `
    <p-tag [styleClass]="'font-semibold ' + base() + ' ' + classe()">
      <ng-content />
    </p-tag>
  `,
})
export class Selo {
  /** Cores e formato, ex.: "bg-lilac text-violet rounded-full". */
  readonly classe = input('bg-chip text-muted');
  readonly tamanho = input<TamanhoSelo>('sm');

  protected readonly base = computed(() => TAMANHOS[this.tamanho()]);
}
