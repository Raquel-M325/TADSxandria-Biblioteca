import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Message } from '@openng/optimus-ui/message';
import { Skeleton } from '@openng/optimus-ui/skeleton';
import { EMPTY, catchError, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';
import { Icone } from '../../../shared/ui/icone';
import { AvaliacaoService } from '../../avaliacoes/avaliacao.service';
import { EtapaService, ParticipacaoEtapa } from '../../etapas/etapa.service';
import { TecnologiaService } from '../../tecnologias/tecnologia.service';
import { AvaliacoesSecao } from '../components/avaliacoes.secao';
import { EtapasDialog } from '../components/etapas.dialog';
import { ProjetoGaleria } from '../components/projeto.galeria';
import { ProjetoInfo } from '../components/projeto.info';
import { ProjetosSimilares } from '../components/projetos.similares';
import { paragrafos, urlAbsoluta } from '../projeto.detalhe';
import { EtapaDetalhe, ProjetoDetalhe } from '../projeto.model';
import { ProjetoService } from '../projeto.service';

type Estado =
  | { tipo: 'carregando' }
  | { tipo: 'erro' }
  | { tipo: 'ok'; projeto: ProjetoDetalhe };

const ESTADO_INICIAL: Estado = { tipo: 'carregando' };
/** `null` enquanto a lista de etapas ainda está carregando. */
const ETAPAS_INICIAIS: EtapaDetalhe[] | null = null;

@Component({
  selector: 'app-projeto-detail',
  imports: [
    DecimalPipe,
    RouterLink,
    Message,
    Skeleton,
    Icone,
    AvaliacoesSecao,
    EtapasDialog,
    ProjetoGaleria,
    ProjetoInfo,
    ProjetosSimilares,
  ],
  template: `
    <main class="bg-surface px-6 py-8">
      <div class="mx-auto flex max-w-7xl flex-col gap-8">
        <div class="flex flex-wrap items-center justify-between gap-4 text-xl">
          <nav aria-label="Breadcrumb" class="flex min-w-0 items-center gap-2">
            <a routerLink="/" class="text-black hover:underline">Início</a>
            <i class="pi pi-chevron-right text-sm" aria-hidden="true"></i>
            <a routerLink="/pesquisa" class="text-black hover:underline">Pesquisa</a>
            @if (projeto(); as p) {
              <i class="pi pi-chevron-right text-sm" aria-hidden="true"></i>
              <span aria-current="page" class="truncate font-semibold text-secondary-500">
                {{ p.titulo }}
              </span>
            }
          </nav>
          <a routerLink="/pesquisa" class="font-medium text-primary-600 hover:underline">
            <i class="pi pi-arrow-left text-base" aria-hidden="true"></i>
            Voltar à pesquisa
          </a>
        </div>

        @if (projeto(); as p) {
          <div class="grid gap-8 lg:grid-cols-3 lg:items-start">
            <div class="flex min-w-0 flex-col gap-6 lg:col-span-2">
              <h1 class="text-5xl font-bold text-primary-500">{{ p.titulo }}</h1>

              <app-projeto-galeria
                [titulo]="p.titulo"
                [etapaId]="etapaSelecionada()?.id ?? null"
                [midias]="etapaSelecionada()?.midias_urls ?? []"
                [logotipo]="p.logotipo"
                [documento]="etapaSelecionada()?.documentos_urls?.[0] ?? null"
                [repositorio]="etapaSelecionada()?.repositorio || null"
              />
            </div>

            <app-projeto-info
              [projeto]="p"
              [etapa]="etapaSelecionada()"
              [participacoes]="participacoesEtapa()"
              [catalogoTecnologias]="tecnologias()"
              [atual]="ehAtual()"
              (trocarEtapa)="dialogAberto.set(true)"
            />
          </div>

          <app-etapas-dialog
            [(visivel)]="dialogAberto"
            [etapas]="etapasOrdenadas()"
            [atualId]="p.etapa_atual?.id ?? null"
            [selecionadaId]="etapaSelecionada()?.id ?? null"
            (selecionar)="irParaEtapa($event)"
          />

          <section class="grid gap-8 rounded-2xl border border-line bg-white p-8 lg:grid-cols-2">
            <div class="space-y-6">
              <h2 class="text-3xl font-semibold text-primary-600">Sobre o projeto</h2>

              <p class="flex flex-wrap items-center gap-3 text-xl">
                <app-icone nome="iconoirStar" tamanho="xl" class="text-gold" />
                <span class="font-medium text-gold">{{ p.avaliacao_geral | number: '1.1-1' }}</span>
                <span class="font-medium text-positive">/ 5,0</span>
                <span class="text-muted">
                  ({{ totalAvaliacoes() }} {{ totalAvaliacoes() === 1 ? 'avaliação' : 'avaliações' }})
                </span>
              </p>

              <div class="space-y-4 text-lg leading-relaxed text-black">
                @for (paragrafo of paragrafos(); track $index) {
                  <p>{{ paragrafo }}</p>
                }
              </div>
            </div>

            <div class="flex min-h-80 items-center justify-center rounded-2xl bg-panel p-8">
              @if (p.logotipo; as logotipo) {
                <img
                  [src]="url(logotipo)"
                  [alt]="'Logotipo do projeto ' + p.titulo"
                  class="max-h-96 max-w-full object-contain"
                />
              } @else {
                <p class="text-4xl font-bold text-secondary-500">{{ p.titulo }}</p>
              }
            </div>
          </section>

          <app-avaliacoes-secao [projetoId]="p.id" (avaliacaoCriada)="aoAvaliar()" />

          <app-projetos-similares [projetoId]="p.id" [categorias]="nomesCategorias()" />
        } @else if (estado().tipo === 'erro') {
          <p-message severity="error">
            Não foi possível carregar o projeto. Ele pode não existir ou o servidor está indisponível.
          </p-message>
        } @else {
          <p-skeleton height="4rem" width="24rem" />
          <p-skeleton height="28rem" borderRadius="1rem" />
        }
      </div>
    </main>
  `,
})
export class ProjetoDetailPage {
  readonly id = input.required<string>();
  /** Fase da etapa exibida (`?etapa=web`); sem ela, vale a etapa atual. */
  readonly etapa = input<string>();

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly projetoService = inject(ProjetoService);
  private readonly etapaService = inject(EtapaService);
  private readonly avaliacaoService = inject(AvaliacaoService);
  private readonly tecnologiaService = inject(TecnologiaService);

  protected readonly tecnologias = this.tecnologiaService.tecnologias;

  private readonly projetoId = computed(() => Number(this.id()));
  private readonly recarregarProjeto = signal(0);
  private readonly gatilhoProjeto = computed(() => ({
    id: this.projetoId(),
    versao: this.recarregarProjeto(),
  }));

  protected readonly estado = toSignal(
    toObservable(this.gatilhoProjeto).pipe(
      switchMap(({ id, versao }) => {
        const requisicao$ = this.projetoService.buscar(id).pipe(
          map((projeto): Estado => ({ tipo: 'ok', projeto })),
          catchError(() => of<Estado>({ tipo: 'erro' })),
        );
        return versao === 0
          ? requisicao$.pipe(startWith<Estado>({ tipo: 'carregando' }))
          : requisicao$;
      }),
    ),
    { initialValue: ESTADO_INICIAL },
  );

  protected readonly projeto = computed(() => {
    const estado = this.estado();
    return estado.tipo === 'ok' ? estado.projeto : null;
  });

  /** Categoria principal + secundárias, usadas na recomendação de projetos. */
  protected readonly nomesCategorias = computed(() => {
    const projeto = this.projeto();
    return projeto ? [projeto.categoria_principal_nome, ...projeto.categorias_secundarias_nomes] : [];
  });

  private readonly etapas = toSignal(
    toObservable(this.projetoId).pipe(
      switchMap((id) =>
        this.etapaService.listar(id).pipe(
          map((etapas): EtapaDetalhe[] | null => etapas),
          catchError(() => of<EtapaDetalhe[]>([])),
          startWith<EtapaDetalhe[] | null>(null),
        ),
      ),
    ),
    { initialValue: ETAPAS_INICIAIS },
  );

  protected readonly dialogAberto = signal(false);

  protected readonly etapaSelecionada = computed(() => {
    const atual = this.projeto()?.etapa_atual ?? null;
    const param = this.etapa();
    const lista = this.etapas();

    if (!param) {
      return atual;
    }

    if (lista) {
      const porId = lista.find((e) => String(e.id) === param);
      if (porId) {
        return porId;
      }
      const porFase = lista.find((e) => e.fase === param);
      if (porFase) {
        return porFase;
      }
    }

    if (atual && (String(atual.id) === param || atual.fase === param)) {
      return atual;
    }

    return atual;
  });

  private readonly chaveParticipacoes = computed(() => {
    const etapa = this.etapaSelecionada();
    return etapa ? `${this.projetoId()}:${etapa.id}` : null;
  });

  protected readonly participacoesEtapa = toSignal(
    toObservable(this.chaveParticipacoes).pipe(
      distinctUntilChanged(),
      switchMap((chave) => {
        if (!chave) {
          return of<ParticipacaoEtapa[]>([]);
        }
        const [projetoId, etapaId] = chave.split(':').map(Number);
        return this.etapaService.listarParticipacoes(projetoId, etapaId).pipe(
          map((lista): ParticipacaoEtapa[] | null => lista),
          catchError(() => of<ParticipacaoEtapa[]>([])),
          startWith<ParticipacaoEtapa[] | null>(null),
        );
      }),
    ),
    { initialValue: null },
  );

  protected readonly ehAtual = computed(
    () => this.etapaSelecionada()?.id === this.projeto()?.etapa_atual?.id,
  );

  protected readonly etapasOrdenadas = computed(() => {
    const atual = this.projeto()?.etapa_atual;
    const lista = this.etapas();
    const base = lista && lista.length > 0 ? lista : atual ? [atual] : [];

    return [...base].sort(
      (a, b) => a.data_publicacao.localeCompare(b.data_publicacao) || a.id - b.id,
    );
  });

  protected readonly paragrafos = computed(() => paragrafos(this.projeto()?.resumo ?? ''));
  protected readonly totalAvaliacoes = computed(() => this.avaliacaoService.avaliacoes().length);
  protected readonly url = urlAbsoluta;

  constructor() {
    this.tecnologiaService
      .load()
      .pipe(
        catchError(() => EMPTY),
        takeUntilDestroyed(),
      )
      .subscribe();

    toObservable(this.projetoId)
      .pipe(
        switchMap((id) => this.avaliacaoService.load(id).pipe(catchError(() => EMPTY))),
        takeUntilDestroyed(),
      )
      .subscribe();

    // Mantém a URL sempre com `?etapa=`: preenche quando falta e corrige identificador inexistente.
    effect(() => {
      const atual = this.projeto()?.etapa_atual;
      if (!atual) {
        return;
      }

      const param = this.etapa();
      const etapas = this.etapas();
      const valida =
        param !== undefined &&
        (String(atual.id) === param ||
          atual.fase === param ||
          etapas === null ||
          etapas.some((e) => String(e.id) === param || e.fase === param));

      if (!valida) {
        this.irParaEtapa(atual, true);
      }
    });
  }

  protected aoAvaliar(): void {
    this.recarregarProjeto.update((v) => v + 1);
  }

  protected irParaEtapa(etapa: EtapaDetalhe, substituir = false): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { etapa: String(etapa.id) },
      queryParamsHandling: 'merge',
      replaceUrl: substituir,
    });
  }
}
