import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsuarioSidebar } from './components/usuario.sidebar';

/** Moldura do painel de usuário: sidebar fixa à esquerda e a página filha ao lado. */
@Component({
  selector: 'app-usuario-layout',
  imports: [RouterOutlet, UsuarioSidebar],
  template: `
    <div class="mx-auto flex max-w-7xl flex-col md:flex-row">
      <app-usuario-sidebar class="md:w-72 md:shrink-0" />
      <main class="min-w-0 flex-1 bg-surface px-6 py-8 md:px-10">
        <router-outlet />
      </main>
    </div>
  `,
})
export class UsuarioLayout {}
