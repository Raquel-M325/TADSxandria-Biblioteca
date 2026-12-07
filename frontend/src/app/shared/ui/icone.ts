import { Component, computed, input } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { NomeIcone } from './icones';

export type TamanhoIcone = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const ESCALA: Record<TamanhoIcone, number> = { xs: 3, sm: 4, md: 5, lg: 6, xl: 8 };

@Component({
  selector: 'app-icone',
  imports: [NgIcon],
  host: { class: 'inline-flex shrink-0', 'aria-hidden': 'true' },
  template: `<ng-icon [name]="nome()" [size]="dimensao()" />`,
})
export class Icone {
  readonly nome = input.required<NomeIcone>();
  readonly tamanho = input<TamanhoIcone>('md');

  protected readonly dimensao = computed(() => `calc(var(--spacing) * ${ESCALA[this.tamanho()]})`);
}
