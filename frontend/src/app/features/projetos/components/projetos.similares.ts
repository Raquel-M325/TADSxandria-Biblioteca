import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Button } from '@openng/optimus-ui/button';
import { catchError, map, of, switchMap } from 'rxjs';
import { Icone } from '../../../shared/ui/icone';
import { CategoriaService } from '../../categorias/categoria.service';
import { urlAbsoluta } from '../projeto.detalhe';
import { Projeto } from '../projeto.model';
import { ProjetoService } from '../projeto.service';

interface Similares {
  categoriaIds: string[];
  projetos: Projeto[];
}

const SEM_SIMILARES: Similares = { categoriaIds: [], projetos: [] };
const LIMITE = 5;

/** Quantas categorias (principal ou secundárias) o projeto tem em comum com a referência. */
function afinidade(projeto: Projeto, nomes: string[]): number {
  const dele = [projeto.categoria_principal_nome, ...projeto.categorias_secundarias_nomes];
  return nomes.filter((nome) => dele.includes(nome)).length;
}

@Component({
  selector: 'app-projetos-similares',
  imports: [DecimalPipe, RouterLink, Button, Icone],
  host: { class: 'block' },
  template: `
    @if (similares().projetos.length > 0) {
      <section aria-labelledby="titulo-similares">
        <div class="mb-6 flex items-center justify-between">
          <h2 id="titulo-similares" class="text-2xl font-semibold text-black">Projetos similares</h2>
          <a
            routerLink="/pesquisa"
            [queryParams]="{ categorias: similares().categoriaIds }"
            class="font-medium text-secondary-500 hover:underline"
          >
            Ver todos <i class="pi pi-arrow-right text-sm" aria-hidden="true"></i>
          </a>
        </div>

        <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          @for (projeto of similares().projetos; track projeto.id) {
            <li class="flex flex-col overflow-hidden rounded-xl border border-divider bg-white">
              <div class="relative">
                @if (projeto.logotipo; as logotipo) {
                  <img [src]="url(logotipo)" [alt]="'Logotipo de ' + projeto.titulo" class="h-40 w-full bg-chip/40 object-contain p-3" />
                } @else {
                  <div class="flex h-40 w-full items-center justify-center bg-chip text-line" aria-hidden="true">
                    <i class="pi pi-image text-4xl"></i>
                  </div>
                }
                <span class="absolute top-2 left-2 flex items-center gap-1 rounded-md bg-night px-2 py-1 text-sm text-white">
                  <app-icone nome="iconoirStar" tamanho="sm" class="text-gold" />
                  {{ projeto.avaliacao_geral | number: '1.1-1' }}
                </span>
              </div>

              <div class="flex flex-1 flex-col gap-3 p-4">
                <h3 class="text-lg font-semibold text-primary-500">{{ projeto.titulo }}</h3>
                <p class="line-clamp-3 text-sm text-black">{{ projeto.resumo || projeto.descricao }}</p>
                <p-button
                  class="mt-auto"
                  label="Saiba mais"
                  icon="pi pi-arrow-right"
                  iconPos="right"
                  severity="success"
                  size="small"
                  [routerLink]="['/projetos', projeto.id]"
                />
              </div>
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class ProjetosSimilares {
  readonly projetoId = input.required<number>();
  /** Nomes da categoria principal e das secundárias do projeto exibido. */
  readonly categorias = input.required<string[]>();

  private readonly categoriaService = inject(CategoriaService);
  private readonly projetoService = inject(ProjetoService);

  private readonly referencia = computed(
    () => ({ id: this.projetoId(), nomes: this.categorias() }),
    { equal: (a, b) => a.id === b.id && a.nomes.join('|') === b.nomes.join('|') },
  );

  protected readonly similares = toSignal(
    toObservable(this.referencia).pipe(
      switchMap(({ id, nomes }) =>
        this.categoriaService.load().pipe(
          map((categorias) =>
            categorias.filter((c) => nomes.includes(c.nome)).map((c) => String(c.id)),
          ),
          switchMap((categoriaIds) => {
            if (categoriaIds.length === 0) {
              return of(SEM_SIMILARES);
            }
            return this.projetoService
              .pesquisar({ termos: '', categorias: categoriaIds, sort: 'avaliacao' })
              .pipe(
                map(
                  (projetos): Similares => ({
                    categoriaIds,
                    // Mais categorias em comum primeiro; empate resolvido pela avaliação.
                    projetos: projetos
                      .filter((p) => p.id !== id)
                      .sort(
                        (a, b) =>
                          afinidade(b, nomes) - afinidade(a, nomes) ||
                          b.avaliacao_geral - a.avaliacao_geral,
                      )
                      .slice(0, LIMITE),
                  }),
                ),
              );
          }),
          catchError(() => of(SEM_SIMILARES)),
        ),
      ),
    ),
    { initialValue: SEM_SIMILARES },
  );

  protected readonly url = urlAbsoluta;
}
