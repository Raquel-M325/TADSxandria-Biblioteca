import { Component, computed, input, linkedSignal, output, signal } from '@angular/core';
import { Badge } from '@openng/optimus-ui/badge';
import { Button } from '@openng/optimus-ui/button';
import { Chip } from '@openng/optimus-ui/chip';
import {
  GrupoFiltro,
  OpcoesFiltro,
  SELECAO_VAZIA,
  Selecao,
  selecaoDe,
} from '../pesquisa.filtro';
import { FiltroGrupo } from './filtro.grupo';

interface ConfigGrupo {
  chave: GrupoFiltro;
  titulo: string;
  prefixo: string;
  icone: string;
  extra: boolean;
}

const GRUPOS: ConfigGrupo[] = [
  { chave: 'anos', titulo: 'Ano de publicação', prefixo: 'Ano', icone: 'pi pi-calendar', extra: false },
  { chave: 'categorias', titulo: 'Eixo temático', prefixo: 'Tema', icone: 'pi pi-book', extra: false },
  { chave: 'plataformas', titulo: 'Plataforma', prefixo: 'Plataforma', icone: 'pi pi-desktop', extra: true },
  { chave: 'status', titulo: 'Status', prefixo: 'Status', icone: 'pi pi-flag', extra: true },
  { chave: 'tecnologias', titulo: 'Tecnologias', prefixo: 'Tecnologia', icone: 'pi pi-code', extra: true },
];

@Component({
  selector: 'app-pesquisa-sidebar',
  imports: [Badge, Button, Chip, FiltroGrupo],
  host: { class: 'block' },
  template: `
    <aside class="rounded-2xl border border-line bg-white p-6">
      <p class="border-b border-line pb-4 text-2xl font-medium text-black">
        Resultados: <span class="text-primary-600">{{ total() }}</span>
      </p>

      <div class="py-2">
        <p-button
          label="Limpar todos"
          icon="pi pi-trash"
          variant="text"
          size="small"
          (onClick)="limparTudo.emit()"
        />
      </div>

      @if (aplicados().length > 0) {
        <section class="border-t border-line py-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-medium text-black">Filtros aplicados</h2>
            <p-badge [value]="aplicados().length" />
          </div>

          <ul class="mt-4 flex flex-wrap gap-2">
            @for (item of aplicados(); track item.chave + item.valor) {
              <li>
                <p-chip
                  [label]="item.rotulo"
                  [removable]="true"
                  styleClass="bg-chip"
                  (onRemove)="remover(item.chave, item.valor)"
                />
              </li>
            }
          </ul>

          <p-button
            label="Limpar filtros aplicados"
            variant="text"
            size="small"
            (onClick)="filtrar.emit(vazia)"
          />
        </section>
      }

      @for (grupo of gruposVisiveis(); track grupo.chave) {
        <app-filtro-grupo
          [chave]="grupo.chave"
          [titulo]="grupo.titulo"
          [icone]="grupo.icone"
          [opcoes]="opcoes()[grupo.chave]"
          [selecionados]="rascunho()[grupo.chave]"
          (selecionadosChange)="atualizar(grupo.chave, $event)"
        />
      }

      <div class="flex flex-col gap-3 border-t border-line pt-4">
        <p-button
          [label]="maisFiltros() ? '- Menos filtros' : '+ Mais filtros'"
          variant="outlined"
          [fluid]="true"
          styleClass="rounded-xl"
          (onClick)="maisFiltros.update((v) => !v)"
        />
        <p-button
          label="Filtrar resultados"
          icon="pi pi-filter"
          [fluid]="true"
          styleClass="rounded-xl"
          (onClick)="filtrar.emit(rascunho())"
        />
      </div>
    </aside>
  `,
})
export class PesquisaSidebar {
  readonly total = input.required<number>();
  readonly aplicado = input.required<Selecao>();
  readonly opcoes = input.required<OpcoesFiltro>();

  readonly filtrar = output<Selecao>();
  readonly limparTudo = output<void>();

  protected readonly vazia = SELECAO_VAZIA;
  protected readonly maisFiltros = signal(false);
  protected readonly rascunho = linkedSignal<Selecao>(() => selecaoDe(this.aplicado()));

  protected readonly gruposVisiveis = computed(() =>
    GRUPOS.filter((grupo) => !grupo.extra || this.maisFiltros()),
  );

  protected readonly aplicados = computed(() => {
    const selecao = selecaoDe(this.aplicado());

    return GRUPOS.flatMap((grupo) =>
      selecao[grupo.chave].map((valor) => {
        const opcao = this.opcoes()[grupo.chave].find((o) => o.valor === valor);
        return { chave: grupo.chave, valor, rotulo: `${grupo.prefixo}: ${opcao?.rotulo ?? valor}` };
      }),
    );
  });

  protected atualizar(chave: GrupoFiltro, valores: string[]): void {
    this.rascunho.update((selecao) => ({ ...selecao, [chave]: valores }));
  }

  protected remover(chave: GrupoFiltro, valor: string): void {
    const selecao = selecaoDe(this.aplicado());
    this.filtrar.emit({ ...selecao, [chave]: selecao[chave].filter((v) => v !== valor) });
  }
}
