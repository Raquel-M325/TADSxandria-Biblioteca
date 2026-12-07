
import { Component, computed, input } from '@angular/core';
import { BreadcrumbModule } from '@openng/optimus-ui/breadcrumb';
import { RouterLink } from '@angular/router';
import type { MigalhaDePaoItem } from '../models/migalha-de-pao.model';


@Component({
  selector: 'app-migalha-de-pao',
  standalone: true,
  imports: [BreadcrumbModule, RouterLink],
  template: `
    <p-breadcrumb
      [model]="itens()"
      aria-label="Caminho de navegação"
    >

      <!-- Personalização dos itens -->
      <ng-template #item let-item>

        @if (item.routerLink) {
          <a
            [routerLink]="item.routerLink"
            class="font-exo2 text-sm text-[#222222] hover:text-[#39851D]"
          >
            {{ item.label }}
          </a>
        } @else {
          <span
            [style.color]="item.label === paginaAtual() ? '#39851D' : '#222222'"
            [class.font-semibold]="item.label === paginaAtual()"
            class="font-exo2 text-sm"
          >
            {{ item.label }}
          </span>
        }


      </ng-template>

      <!-- Personalização do separador -->
      <ng-template #separator>
        <span class="text-black mx-1">
          &gt;
        </span>
      </ng-template>

    </p-breadcrumb>
  `
})
export class MigalhaDePaoComponent {

  // Caminho percorrido até a página atual
  caminho = input.required<MigalhaDePaoItem[]>();

  // Adapta os itens para o formato do Optimus UI
  itens = computed(() => [
    {
      label: 'Início',
      routerLink: '/'
    },
    ...this.caminho().map(item => ({
      label: item.label
    }))
  ]);


  // Identifica automaticamente a página atual
  paginaAtual = computed(() =>
    this.caminho().at(-1)?.label ?? ''
  );

}
