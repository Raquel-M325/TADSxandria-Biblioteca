import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Message } from '@openng/optimus-ui/message';
import { Skeleton } from '@openng/optimus-ui/skeleton';
import { Observable, catchError, map, of, startWith, throwError } from 'rxjs';
import { AuthService } from '../../../core/auth.service';
import { Botao } from '../../../shared/ui/botao';
import { Cartao } from '../../../shared/ui/cartao';
import { Icone } from '../../../shared/ui/icone';
import { Migalha, Migalhas } from '../../../shared/ui/migalhas';
import { ProjetoCardCompacto } from '../../projetos/components/projeto.card-compacto';
import { Projeto } from '../../projetos/projeto.model';
import { ProjetoService } from '../../projetos/projeto.service';

type Estado = { tipo: 'carregando' } | { tipo: 'erro' } | { tipo: 'ok'; projetos: Projeto[] };

const ESTADO_INICIAL: Estado = { tipo: 'carregando' };

@Component({
  selector: 'app-projetos-pertencentes',
  imports: [
    RouterLink,
    Message,
    Skeleton,
    Botao,
    Cartao,
    Icone,
    Migalhas,
    ProjetoCardCompacto,
  ],
  template: `
    <div class="flex flex-col gap-8">
      <app-migalhas [itens]="migalhas" />

      <app-cartao class="p-8">
        <h1 class="text-3xl font-bold text-primary-500">Projetos Pertencentes</h1>
        <hr class="my-4 border-divider" />

        @switch (estado().tipo) {
          @case ('carregando') {
            <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              @for (item of esqueleto; track item) {
                <p-skeleton height="14rem" borderRadius="0.375rem" />
              }
            </div>
          }
          @case ('erro') {
            <p-message severity="error">Não foi possível carregar seus projetos. Tente novamente.</p-message>
          }
          @default {
            <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              @for (projeto of projetos(); track projeto.id) {
                <li><app-projeto-card-compacto [projeto]="projeto" /></li>
              } @empty {
                <li class="text-muted sm:col-span-2 lg:col-span-3">Você ainda não possui projetos.</li>
              }
            </ul>
          }
        }

        <footer class="mt-10 flex flex-wrap items-center justify-between gap-4">
          <app-botao
            severidade="success"
            classe="rounded-md border-confirm bg-confirm hover:bg-confirm/90"
            routerLink="/submissoes"
          >
            <app-icone nome="iconoirPlusCircle" />
            Submeter novo projeto
          </app-botao>
        </footer>
      </app-cartao>
    </div>
  `,
})
export class ProjetosPertencentesPage {
  private readonly projetoService = inject(ProjetoService);
  private readonly authService = inject(AuthService);

  protected readonly esqueleto = [1, 2, 3];
  protected readonly migalhas: Migalha[] = [
    { rotulo: 'Início', rota: '/' },
    { rotulo: 'Pesquisa', rota: '/pesquisa' },
    { rotulo: 'Gerenciar Projetos' },
  ];

  protected readonly estado = toSignal(
    this.carregar().pipe(
      map((projetos): Estado => ({ tipo: 'ok', projetos })),
      catchError(() => of<Estado>({ tipo: 'erro' })),
      startWith<Estado>({ tipo: 'carregando' }),
    ),
    { initialValue: ESTADO_INICIAL },
  );

  protected readonly projetos = computed(() => {
    const estado = this.estado();
    return estado.tipo === 'ok' ? estado.projetos : [];
  });

  private carregar(): Observable<Projeto[]> {
    const usuario = this.authService.getUser();

    return usuario
      ? this.projetoService.listarDoUsuario(usuario.id)
      : throwError(() => new Error('Usuário não autenticado'));
  }
}
