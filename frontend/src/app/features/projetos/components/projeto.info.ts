import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { Button } from '@openng/optimus-ui/button';
import { Tag } from '@openng/optimus-ui/tag';
import { Etiqueta } from '../../../shared/ui/etiqueta';
import { ParticipacaoEtapa } from '../../etapas/etapa.service';
import { Tecnologia } from '../../tecnologias/tecnologia.model';
import { urlAbsoluta } from '../projeto.detalhe';
import { EtapaDetalhe, ProjetoDetalhe } from '../projeto.model';
import { FASE_VISUAL, STATUS_VISUAL } from '../projeto.visual';
import { InfoLinha } from './info.linha';

const TAG = 'px-4 py-2 text-xs font-semibold ';

interface OrientadorExibicao {
  chave: string;
  nome: string;
  coorientador: boolean;
}

@Component({
  selector: 'app-projeto-info',
  imports: [DatePipe, Button, Tag, Etiqueta, InfoLinha],
  host: { class: 'block min-w-0' },
  template: `
    <aside class="overflow-hidden rounded-2xl border border-line bg-white">
      <header class="px-6 py-5">
        <div class="flex items-center justify-between gap-2">
          <h2 class="flex items-center gap-3 text-xl font-semibold text-black">
            <i class="pi pi-globe text-3xl text-positive" aria-hidden="true"></i>
            Plataforma: {{ plataformas() }}
          </h2>
          <p-button
            icon="pi pi-sync"
            variant="text"
            severity="secondary"
            [rounded]="true"
            ariaLabel="Trocar a etapa exibida"
            (onClick)="trocarEtapa.emit()"
          />
        </div>

        @if (tecnologias().length > 0) {
          <ul class="mt-3 flex flex-wrap gap-2" aria-label="Tecnologias da etapa">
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
        }
      </header>

      <app-info-linha icone="pi pi-users" rotulo="Colaboradores">
        @if (participacoes() === null) {
          <span class="text-muted">Carregando...</span>
        } @else {
          <ul class="space-y-1">
            @for (membro of colaboradores(); track membro.id) {
              <li [class]="membro.ativo ? 'text-positive' : 'text-alert'">
                {{ membro.nome }}
              </li>
            } @empty {
              <li class="text-muted">Não informado</li>
            }
          </ul>
        }
      </app-info-linha>

      <app-info-linha icone="pi pi-user" rotulo="Orientadores">
        <ul class="space-y-1">
          @for (orientador of orientadores(); track orientador.chave) {
            <li class="text-primary-600">
              {{ orientador.nome }}
              @if (orientador.coorientador) {
                <span class="text-xs text-muted">(Coorientador)</span>
              }
            </li>
          } @empty {
            <li class="text-muted">Não informado</li>
          }
        </ul>
      </app-info-linha>

      <section class="border-t border-divider px-6 py-4">
        <h3 class="flex items-center gap-3 font-semibold text-black">
          <i class="pi pi-calendar text-xl text-positive" aria-hidden="true"></i>
          Período do projeto
        </h3>
        <div class="mx-auto mt-4 grid max-w-xs grid-cols-2 divide-x divide-divider rounded-xl border border-divider py-4 text-center text-sm">
          <div>
            <p class="text-xs font-semibold text-positive">Criação</p>
            <p>{{ inicio() | date: 'dd/MM/yyyy' }}</p>
          </div>
          <div>
            <p class="text-xs font-semibold text-muted">Finalização</p>
            <p>{{ fim() ? (fim() | date: 'dd/MM/yyyy') : '—' }}</p>
          </div>
        </div>
      </section>

      <app-info-linha icone="pi pi-check-circle" rotulo="Status">
        <p-tag [value]="status().rotulo" [styleClass]="tag + status().tag" />
      </app-info-linha>

      <app-info-linha icone="pi pi-tag" rotulo="Categoria">
        <p-tag
          [value]="projeto().categoria_principal_nome"
          [styleClass]="tag + 'bg-primary-soft text-primary-600'"
        />
      </app-info-linha>

      @if (projeto().categorias_secundarias_nomes.length > 0) {
        <app-info-linha icone="pi pi-bookmark" rotulo="Subcategoria">
          @for (nome of projeto().categorias_secundarias_nomes; track nome) {
            <p-tag [value]="nome" [styleClass]="tag + 'bg-info-soft text-info'" />
          }
        </app-info-linha>
      }

      <app-info-linha icone="pi pi-file" rotulo="Descrição">
        <p class="leading-relaxed">{{ projeto().descricao }}</p>
      </app-info-linha>

      @if (descricaoEtapa(); as complemento) {
        <app-info-linha icone="pi pi-align-left" rotulo="Descrição da etapa">
          <p class="leading-relaxed">{{ complemento }}</p>
        </app-info-linha>
      }

      @if (fase(); as fase) {
        <app-info-linha icone="pi pi-flag" [rotulo]="atual() ? 'Fase atual' : 'Fase'">
          <p-tag [value]="fase.titulo" [styleClass]="tag + 'bg-danger-soft text-alert'" />
        </app-info-linha>
      }
    </aside>
  `,
})
export class ProjetoInfo {
  readonly projeto = input.required<ProjetoDetalhe>();
  /** Etapa exibida (escolhida pelo usuário ou a atual). */
  readonly etapa = input.required<EtapaDetalhe | null>();
  readonly participacoes = input<ParticipacaoEtapa[] | null>(null);
  readonly catalogoTecnologias = input<Tecnologia[]>([]);
  readonly atual = input(true);

  readonly trocarEtapa = output<void>();

  protected readonly tag = TAG;

  protected readonly tecnologias = computed(() => {
    const etapa = this.etapa();
    if (!etapa) {
      return [];
    }

    const porId = new Map(this.catalogoTecnologias().map((t) => [t.id, t]));
    return etapa.tecnologias.map((id, i) => {
      const icone = porId.get(id)?.icone;
      return {
        id,
        nome: porId.get(id)?.nome ?? etapa.tecnologias_nomes[i] ?? '',
        icone: icone ? urlAbsoluta(icone) : null,
      };
    });
  });

  protected readonly status = computed(() => STATUS_VISUAL[this.etapa()?.status ?? 'andamento']);
  protected readonly fase = computed(() => {
    const etapa = this.etapa();
    return etapa ? FASE_VISUAL[etapa.fase] : null;
  });
  protected readonly plataformas = computed(
    () => this.etapa()?.plataformas_nomes.join(', ') || 'Não informada',
  );
  protected readonly inicio = computed(
    () => this.etapa()?.data_publicacao ?? this.projeto().data_criacao,
  );
  protected readonly fim = computed(() => this.etapa()?.data_finalizacao ?? null);

  protected readonly descricaoEtapa = computed(() => {
    const complemento = this.etapa()?.descricao_complementar?.trim() ?? '';
    if (!complemento || complemento === this.projeto().descricao.trim()) {
      return null;
    }
    return complemento;
  });

  protected readonly colaboradores = computed(() => {
    const lista = this.participacoes();
    if (!lista) {
      return [];
    }
    const orientadorId = this.etapa()?.orientador;
    return lista
      .filter((p) => p.tipo !== 'coorientador' && p.usuario !== orientadorId)
      .map((p) => ({
        id: p.id,
        nome: p.usuario_nome || p.usuario_email,
        ativo: p.ativo,
      }));
  });

  protected readonly orientadores = computed<OrientadorExibicao[]>(() => {
    const etapa = this.etapa();
    const resultado: OrientadorExibicao[] = [];

    if (etapa?.orientador_nome) {
      resultado.push({
        chave: `orientador-${etapa.orientador}`,
        nome: etapa.orientador_nome,
        coorientador: false,
      });
    }

    const lista = this.participacoes() ?? [];
    for (const p of lista) {
      if (p.tipo === 'coorientador' && p.usuario !== etapa?.orientador) {
        resultado.push({
          chave: `coorientador-${p.id}`,
          nome: p.usuario_nome || p.usuario_email,
          coorientador: true,
        });
      }
    }

    return resultado;
  });
}
