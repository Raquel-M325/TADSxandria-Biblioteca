import { Component, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icone } from './icone';
import { NomeIcone } from './icones';

/** Item de navegação lateral: fica roxo com texto branco na rota ativa. */
@Component({
  selector: 'app-nav-item',
  imports: [RouterLink, RouterLinkActive, Icone],
  host: { class: 'block' },
  template: `
    <a
      routerLinkActive
      class="flex items-center gap-4 rounded-md px-4 py-3 text-lg font-medium"
      [class]="ativo() ? 'bg-primary-600 text-white' : 'text-black hover:bg-primary-50'"
      [routerLink]="rota()"
      (isActiveChange)="ativo.set($event)"
    >
      <app-icone [nome]="icone()" tamanho="lg" [class]="ativo() ? 'text-white' : corIcone()" />
      {{ rotulo() }}
    </a>
  `,
})
export class NavItem {
  readonly rota = input.required<string>();
  readonly rotulo = input.required<string>();
  readonly icone = input.required<NomeIcone>();
  /** Cor do ícone quando o item não está ativo. */
  readonly corIcone = input('text-black');

  protected readonly ativo = signal(false);
}
