import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Avatar } from '@openng/optimus-ui/avatar';
import { Button } from '@openng/optimus-ui/button';
import { InputText } from '@openng/optimus-ui/inputtext';
import { Message } from '@openng/optimus-ui/message';
import { Select } from '@openng/optimus-ui/select';
import { AuthService } from '../../../core/auth.service';
import { Estrelas } from '../../../shared/ui/estrelas';
import { AvaliacaoService } from '../../avaliacoes/avaliacao.service';
import { tempoRelativo } from '../projeto.detalhe';

type Ordem = 'recentes' | 'antigos' | 'nota';

const ORDENS: { valor: Ordem; rotulo: string }[] = [
  { valor: 'recentes', rotulo: 'Mais recentes' },
  { valor: 'antigos', rotulo: 'Mais antigos' },
  { valor: 'nota', rotulo: 'Melhor nota' },
];

@Component({
  selector: 'app-avaliacoes-secao',
  imports: [FormsModule, RouterLink, Avatar, Button, Estrelas, InputText, Message, Select],
  host: { class: 'grid gap-8 lg:grid-cols-3 lg:items-start' },
  template: `
    <section class="rounded-2xl border border-line bg-white p-6 lg:col-span-2">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <h2 class="text-2xl font-semibold text-primary-600">Comentários ({{ avaliacoes().length }})</h2>
        <div class="flex items-center gap-3">
          <label for="ordem" class="text-lg font-semibold text-black">Ordenar por:</label>
          <p-select
            inputId="ordem"
            [options]="ordens"
            optionLabel="rotulo"
            optionValue="valor"
            [(ngModel)]="ordem"
            styleClass="rounded-xl"
          />
        </div>
      </div>

      <ul class="mt-6 space-y-4">
        @for (avaliacao of ordenadas(); track avaliacao.id) {
          <li class="flex gap-4 rounded-xl border border-divider p-4">
            <p-avatar [label]="inicial(avaliacao.usuario_nome)" shape="circle" size="xlarge" styleClass="bg-divider" />
            <div class="min-w-0 flex-1 space-y-2">
              <p class="flex flex-wrap items-baseline gap-3">
                <span class="text-lg font-semibold text-black">{{ avaliacao.usuario_nome }}</span>
                @if (avaliacao.data_criacao; as data) {
                  <span class="text-sm text-muted">{{ tempo(data) }}</span>
                }
              </p>
              <app-estrelas [valor]="avaliacao.nota" [somenteLeitura]="true" />
              <p class="break-words text-black">{{ avaliacao.comentario }}</p>
            </div>
          </li>
        } @empty {
          <li class="text-muted">Ainda não há comentários. Seja o primeiro a avaliar!</li>
        }
      </ul>
    </section>

    <section class="rounded-2xl border border-line bg-white p-6">
      <h2 class="text-xl font-semibold text-black">Faça a sua avaliação!</h2>

      @if (authService.isAuthenticated()) {
        <form class="mt-4 space-y-4" (ngSubmit)="enviar()">
          <app-estrelas [(valor)]="nota" tamanho="xl" />

          <div class="flex items-center gap-3">
            <input
              pInputText
              name="comentario"
              aria-label="Comentário"
              placeholder="Deixe seu comentário..."
              class="flex-1"
              [(ngModel)]="comentario"
            />
            <p-button
              type="submit"
              icon="pi pi-send"
              [rounded]="true"
              ariaLabel="Enviar avaliação"
              [loading]="enviando()"
              [disabled]="nota() === 0"
            />
          </div>

          @if (erro(); as mensagemErro) {
            <p-message severity="error">
              {{ mensagemErro }}
            </p-message>
          }
        </form>
      } @else {
        <p class="mt-4 text-black">
          Para avaliar este projeto, <a routerLink="/login" class="font-semibold text-primary-600 underline">entre na sua conta</a>
          ou <a routerLink="/cadastra-conta" class="font-semibold text-primary-600 underline">cadastre-se</a>.
        </p>
      }
    </section>
  `,
})
export class AvaliacoesSecao {
  readonly projetoId = input.required<number>();
  readonly avaliacaoCriada = output<void>();

  protected readonly authService = inject(AuthService);
  private readonly avaliacaoService = inject(AvaliacaoService);

  protected readonly ordens = ORDENS;
  protected readonly avaliacoes = this.avaliacaoService.avaliacoes;
  protected readonly ordem = signal<Ordem>('recentes');
  protected readonly nota = signal(0);
  protected readonly comentario = signal('');
  protected readonly enviando = signal(false);
  protected readonly erro = signal<string | null>(null);

  protected readonly ordenadas = computed(() => {
    const lista = [...this.avaliacoes()];
    const chaveTemporal = (item: { id: number; data_criacao?: string }) => {
      if (item.data_criacao) {
        const ms = new Date(item.data_criacao).getTime();
        if (!Number.isNaN(ms)) {
          return ms;
        }
      }
      return item.id;
    };

    switch (this.ordem()) {
      case 'antigos':
        return lista.sort((a, b) => chaveTemporal(a) - chaveTemporal(b));
      case 'nota':
        return lista.sort((a, b) => b.nota - a.nota || b.id - a.id);
      default:
        return lista.sort((a, b) => chaveTemporal(b) - chaveTemporal(a));
    }
  });

  protected readonly tempo = tempoRelativo;

  protected inicial(nome: string): string {
    return (nome || '?').charAt(0).toUpperCase();
  }

  protected enviar(): void {
    const usuario = this.authService.getUser();
    if (!usuario) {
      this.erro.set('Sessão inválida. Faça login novamente para enviar sua avaliação.');
      return;
    }

    this.enviando.set(true);
    this.erro.set(null);

    this.avaliacaoService
      .create(this.projetoId(), {
        usuario: usuario.id,
        nota: this.nota(),
        comentario: this.comentario().trim(),
      })
      .subscribe({
        next: () => {
          this.nota.set(0);
          this.comentario.set('');
          this.enviando.set(false);
          this.avaliacaoCriada.emit();
        },
        error: (err: HttpErrorResponse) => {
          this.erro.set(this.extrairMensagemErro(err));
          this.enviando.set(false);
        },
      });
  }

  private extrairMensagemErro(err: HttpErrorResponse): string {
    const corpo = err.error;
    if (corpo && typeof corpo === 'object') {
      const registro = corpo as Record<string, unknown>;
      if (typeof registro['detail'] === 'string') {
        return registro['detail'];
      }
      const primeiro = Object.values(registro)[0];
      if (Array.isArray(primeiro) && typeof primeiro[0] === 'string') {
        return primeiro[0];
      }
      if (typeof primeiro === 'string') {
        return primeiro;
      }
    }
    return 'Não foi possível enviar sua avaliação. Verifique se você já avaliou este projeto.';
  }
}
