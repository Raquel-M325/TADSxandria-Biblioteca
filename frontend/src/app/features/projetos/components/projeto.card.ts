import { DatePipe } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '@openng/optimus-ui/button';
import { Etiqueta } from '../../../shared/ui/etiqueta';
import { Tecnologia } from '../../tecnologias/tecnologia.model';
import { dataPublicacao } from '../pesquisa.filtro';
import { urlAbsoluta } from '../projeto.detalhe';
import { Projeto } from '../projeto.model';
import { FASE_VISUAL, STATUS_VISUAL } from '../projeto.visual';

@Component({
  selector: 'app-projeto-card',
  imports: [DatePipe, RouterLink, Button, Etiqueta],
  host: { class: 'block' },
  template: `
    <article class=" flex flex-col gap-6 rounded-2xl border border-line bg-white p-4 md:flex-row">
      @if (projeto().logotipo; as logotipo) {
        <img
          [src]="logotipo"
          [alt]="'Logotipo do projeto ' + projeto().titulo"
          class="aspect-5/4 w-full rounded-xl bg-chip/40 object-contain p-3 md:w-72 md:shrink-0"
        />
      } @else {
        <div
          class="flex aspect-5/4 w-full items-center justify-center rounded-xl bg-chip text-line md:w-72 md:shrink-0"
          aria-hidden="true"
        >
          <i class="pi pi-image text-5xl"></i>
        </div>
      }

      <div class="flex min-w-0 flex-1 flex-col gap-4">
        <div class="flex flex-wrap items-center gap-3 pr-12">
          <h2 class="text-2xl font-semibold text-primary-500">{{ projeto().titulo }}</h2>
          <i class="text-2xl" [class]="status().icone + ' ' + status().cor" [title]="status().rotulo"></i>
          @if (fase(); as fase) {
            <i class="text-2xl text-primary-500" [class]="fase.icone" [title]="fase.rotulo"></i>
          }
        </div>

        <p class="line-clamp-3 text-lg text-ink">{{ projeto().resumo || projeto().descricao }}</p>

        <div class="mt-auto flex flex-wrap items-end justify-between gap-4">
          <div class="flex flex-col text-lg text-ink">
            <span class="flex items-center gap-2">
              <i class="pi pi-calendar" aria-hidden="true"></i>
              Publicado em:
            </span>
            <time class="text-xl" [attr.datetime]="data()">
              {{ data() | date: "d 'de' MMM 'de' y" }}
            </time>
          </div>

          <ul class="flex flex-wrap gap-2">
            @for (tecnologia of tecnologias(); track tecnologia.id) {
              <li>
                <app-etiqueta>
                  @if (tecnologia.icone; as icone) {
                    <img [src]="icone" alt="" class="size-4 object-contain" />
                  }
                  {{ tecnologia.nome }}
                </app-etiqueta>
              </li>
            }
          </ul>

          <p-button
            label="Ver detalhes"
            icon="pi pi-arrow-right"
            iconPos="right"
            severity="success"
            size="small"
            [routerLink]="['/projetos', projeto().id]"
          />
        </div>
      </div>
    </article>
  `,
})
export class ProjetoCard {
  readonly projeto = input.required<Projeto>();
  /** Catálogo de tecnologias (traz os ícones, que a listagem de projetos não envia). */
  readonly catalogo = input<Tecnologia[]>([]);

  protected readonly status = computed(
    () => STATUS_VISUAL[this.projeto().etapa_atual?.status ?? 'andamento'],
  );
  protected readonly fase = computed(() => {
    const etapa = this.projeto().etapa_atual;
    return etapa ? FASE_VISUAL[etapa.fase] : null;
  });
  protected readonly tecnologias = computed(() => {
    const etapa = this.projeto().etapa_atual;
    if (!etapa) {
      return [];
    }

    const porId = new Map(this.catalogo().map((t) => [t.id, t]));
    return etapa.tecnologias.map((id, i) => {
      const icone = porId.get(id)?.icone;
      return {
        id,
        nome: porId.get(id)?.nome ?? etapa.tecnologias_nomes[i] ?? '',
        icone: icone ? urlAbsoluta(icone) : null,
      };
    });
  });
  protected readonly data = computed(() => dataPublicacao(this.projeto()));
}
