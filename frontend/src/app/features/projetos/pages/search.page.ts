import { Component, DestroyRef, computed, inject, linkedSignal, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Button } from '@openng/optimus-ui/button';
import { InputText } from '@openng/optimus-ui/inputtext';
import { Message } from '@openng/optimus-ui/message';
import { Select } from '@openng/optimus-ui/select';
import { Skeleton } from '@openng/optimus-ui/skeleton';
import { EMPTY, Observable, catchError, map, of, startWith, switchMap } from 'rxjs';
import { CategoriaService } from '../../categorias/categoria.service';
import { PlataformaService } from '../../plataformas/plataforma.service';
import { TecnologiaService } from '../../tecnologias/tecnologia.service';
import { PesquisaSidebar } from '../components/pesquisa.sidebar';
import { ProjetoCard } from '../components/projeto.card';
import {
  FiltroPesquisa,
  ORDENACOES,
  SELECAO_VAZIA,
  Selecao,
  TAMANHO_PAGINA,
  filtrarProjetos,
  lerFiltro,
  montarOpcoes,
  paraQueryParams,
} from '../pesquisa.filtro';
import { ConsultaProjetos, OrdenacaoProjeto, Projeto } from '../projeto.model';
import { ProjetoService } from '../projeto.service';

type Estado = { tipo: 'carregando' } | { tipo: 'erro' } | { tipo: 'ok'; projetos: Projeto[] };

const ESTADO_INICIAL: Estado = { tipo: 'carregando' };

@Component({
  selector: 'app-projeto-search',
  imports: [
    FormsModule,
    RouterLink,
    Button,
    InputText,
    Message,
    Select,
    Skeleton,
    PesquisaSidebar,
    ProjetoCard,
  ],
  template: `
    <main class="bg-surface px-6 py-8">
      <div class="mx-auto flex max-w-7xl flex-col gap-8">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xl">
          <a routerLink="/" class="text-black hover:underline">Início</a>
          <i class="pi pi-chevron-right text-sm" aria-hidden="true"></i>
          <span aria-current="page" class="font-semibold text-secondary-500">Pesquisa</span>
        </nav>

        <form class="flex flex-col gap-4 sm:flex-row" role="search" (ngSubmit)="buscar()">
          <input
            pInputText
            type="search"
            name="termos"
            aria-label="Pesquisar projetos"
            placeholder="Pesquise um PDS por título, descrição, palavra-chave..."
            class="h-16 flex-1 rounded-3xl border-line bg-white px-8 text-xl"
            [(ngModel)]="termosInput"
          />
          <p-button
            type="submit"
            label="Buscar"
            icon="pi pi-search"
            size="large"
            styleClass="h-16 rounded-3xl px-10 text-2xl"
          />
        </form>

        @if (erroFiltros()) {
          <p-message severity="warn">Não foi possível carregar todos os filtros.</p-message>
        }

        <div class="flex flex-col gap-8 lg:flex-row lg:items-start">
          <app-pesquisa-sidebar
            class="lg:w-80 lg:shrink-0"
            [total]="filtrados().length"
            [aplicado]="filtro()"
            [opcoes]="opcoes()"
            (filtrar)="filtrar($event)"
            (limparTudo)="limparTudo()"
          />

          <section class="flex min-w-0 flex-1 flex-col gap-6" aria-label="Resultados da pesquisa">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-4">
                <label for="ordenacao" class="text-lg font-semibold text-black">Ordenar por</label>
                <p-select
                  inputId="ordenacao"
                  [options]="ordenacoes"
                  optionLabel="rotulo"
                  optionValue="valor"
                  [ngModel]="filtro().sort"
                  (onChange)="ordenar($event.value)"
                  styleClass="w-72 rounded-xl"
                />
              </div>

              <div class="flex items-center gap-3 text-lg text-black">
                <label for="pagina">Página</label>
                <p-select
                  inputId="pagina"
                  [options]="paginas()"
                  [ngModel]="paginaAtual()"
                  (onChange)="irParaPagina($event.value)"
                  styleClass="w-24 rounded-xl"
                />
                <span>de {{ totalPaginas() }}</span>
              </div>
            </div>

            @if (estado().tipo === 'carregando') {
              @for (item of esqueleto; track item) {
                <p-skeleton height="14rem" borderRadius="1rem" />
              }
            } @else if (estado().tipo === 'erro') {
              <p-message severity="error">Erro ao carregar os projetos. Tente novamente.</p-message>
            } @else {
              @for (projeto of visiveis(); track projeto.id) {
                <app-projeto-card [projeto]="projeto" [catalogo]="tecnologias()" />
              } @empty {
                <p-message severity="info">
                  Nenhum projeto encontrado para os critérios selecionados.
                </p-message>
              }
            }
          </section>
        </div>
      </div>
    </main>
  `,
})
export class ProjetoSearchPage {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly projetoService = inject(ProjetoService);
  private readonly categoriaService = inject(CategoriaService);
  private readonly plataformaService = inject(PlataformaService);
  private readonly tecnologiaService = inject(TecnologiaService);

  protected readonly ordenacoes = ORDENACOES;
  protected readonly tecnologias = this.tecnologiaService.tecnologias;
  protected readonly esqueleto = [1, 2, 3];
  protected readonly erroFiltros = signal(false);

  // A URL é a fonte da verdade: termos, ordenação, filtros e página.
  private readonly params = toSignal(this.route.queryParamMap, { requireSync: true });
  protected readonly filtro = computed(() => lerFiltro(this.params()));
  protected readonly termosInput = linkedSignal(() => this.filtro().termos);

  // Só termos, categorias e sort vão para a API; mudar página/outros filtros não refaz a requisição.
  private readonly consulta = computed<ConsultaProjetos>(
    () => {
      const { termos, categorias, sort } = this.filtro();
      return { termos, categorias, sort };
    },
    {
      equal: (a, b) =>
        a.termos === b.termos && a.sort === b.sort && a.categorias.join() === b.categorias.join(),
    },
  );

  protected readonly estado = toSignal(
    toObservable(this.consulta).pipe(
      switchMap((consulta) =>
        this.projetoService.pesquisar(consulta).pipe(
          map((projetos): Estado => ({ tipo: 'ok', projetos })),
          catchError(() => of<Estado>({ tipo: 'erro' })),
          startWith<Estado>({ tipo: 'carregando' }),
        ),
      ),
    ),
    { initialValue: ESTADO_INICIAL },
  );

  private readonly todos = computed(() => {
    const estado = this.estado();
    return estado.tipo === 'ok' ? estado.projetos : [];
  });

  protected readonly filtrados = computed(() => filtrarProjetos(this.todos(), this.filtro()));
  protected readonly totalPaginas = computed(() =>
    Math.max(1, Math.ceil(this.filtrados().length / TAMANHO_PAGINA)),
  );
  protected readonly paginaAtual = computed(() => Math.min(this.filtro().page, this.totalPaginas()));
  protected readonly paginas = computed(() =>
    Array.from({ length: this.totalPaginas() }, (_, i) => i + 1),
  );
  protected readonly visiveis = computed(() => {
    const inicio = (this.paginaAtual() - 1) * TAMANHO_PAGINA;
    return this.filtrados().slice(inicio, inicio + TAMANHO_PAGINA);
  });

  protected readonly opcoes = computed(() =>
    montarOpcoes(
      this.todos(),
      this.categoriaService.categorias(),
      this.plataformaService.plataformas(),
      this.tecnologiaService.tecnologias(),
    ),
  );

  constructor() {
    const carregamentos: Observable<unknown>[] = [
      this.categoriaService.load(),
      this.plataformaService.load(),
      this.tecnologiaService.load(),
    ];

    for (const carregamento of carregamentos) {
      carregamento
        .pipe(
          catchError(() => {
            this.erroFiltros.set(true);
            return EMPTY;
          }),
          takeUntilDestroyed(this.destroyRef),
        )
        .subscribe();
    }
  }

  protected buscar(): void {
    this.navegar({ ...this.filtro(), termos: this.termosInput().trim(), page: 1 });
  }

  protected ordenar(sort: OrdenacaoProjeto): void {
    this.navegar({ ...this.filtro(), sort, page: 1 });
  }

  protected irParaPagina(page: number): void {
    this.navegar({ ...this.filtro(), page });
  }

  protected filtrar(selecao: Selecao): void {
    this.navegar({ ...this.filtro(), ...selecao, page: 1 });
  }

  protected limparTudo(): void {
    this.navegar({ ...this.filtro(), ...SELECAO_VAZIA, termos: '', page: 1 });
  }

  private navegar(filtro: FiltroPesquisa): void {
    void this.router.navigate([], { relativeTo: this.route, queryParams: paraQueryParams(filtro) });
  }
}
