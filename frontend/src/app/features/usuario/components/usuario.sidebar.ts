import { Component } from '@angular/core';
import { NavItem } from '../../../shared/ui/nav-item';
import { NomeIcone } from '../../../shared/ui/icones';

interface ItemNavegacao {
  rotulo: string;
  rota: string;
  icone: NomeIcone;
  corIcone?: string;
}

const ITENS: ItemNavegacao[] = [
  { rotulo: 'Meu Perfil', rota: '/meu-perfil', icone: 'iconoirUser' },
  { rotulo: 'Gerenciar Projetos', rota: '/usuario/projetos', icone: 'iconoirPage' },
];

const CONFIGURACOES: ItemNavegacao = {
  rotulo: 'Configurações',
  rota: '/usuario/configuracoes',
  icone: 'iconoirTools',
};

@Component({
  selector: 'app-usuario-sidebar',
  imports: [NavItem],
  host: { class: 'block' },
  template: `
    <aside class="flex h-full flex-col justify-between border-r border-line bg-white">
      <div>
        <h2 class="px-6 py-6 text-2xl font-bold text-primary-600">Painel de Usuário</h2>

        <nav aria-label="Painel de usuário" class="flex flex-col gap-2 border-t border-divider px-5 py-4">
          @for (item of itens; track item.rota) {
            <app-nav-item
              [rota]="item.rota"
              [rotulo]="item.rotulo"
              [icone]="item.icone"
              [corIcone]="item.corIcone ?? 'text-black'"
            />
          }
        </nav>
      </div>

      <div class="border-t border-divider px-5 py-4">
        <app-nav-item
          [rota]="configuracoes.rota"
          [rotulo]="configuracoes.rotulo"
          [icone]="configuracoes.icone"
        />
      </div>
    </aside>
  `,
})
export class UsuarioSidebar {
  protected readonly itens = ITENS;
  protected readonly configuracoes = CONFIGURACOES;
}
