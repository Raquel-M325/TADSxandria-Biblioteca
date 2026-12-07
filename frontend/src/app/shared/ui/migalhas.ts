import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Migalha {
  rotulo: string;
  /** Sem link = página atual (último item). */
  rota?: string;
}

@Component({
  selector: 'app-migalhas',
  imports: [RouterLink],
  template: `
    <nav aria-label="Breadcrumb">
      <ol class="flex flex-wrap items-center gap-2 text-base">
        @for (item of itens(); track item.rotulo; let ultimo = $last) {
          <li class="flex items-center gap-2">
            @if (item.rota && !ultimo) {
              <a [routerLink]="item.rota" class="text-black hover:underline">{{ item.rotulo }}</a>
              <span aria-hidden="true">&gt;</span>
            } @else {
              <span aria-current="page" class="font-semibold text-secondary-500">{{ item.rotulo }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class Migalhas {
  readonly itens = input.required<Migalha[]>();
}
