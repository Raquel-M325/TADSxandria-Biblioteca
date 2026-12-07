import { Component, computed, input, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Checkbox } from '@openng/optimus-ui/checkbox';
import { OpcaoFiltro } from '../pesquisa.filtro';

const LIMITE_INICIAL = 5;

@Component({
  selector: 'app-filtro-grupo',
  imports: [FormsModule, Checkbox],
  host: { class: 'block' },
  template: `
    <section class="border-t border-line py-4">
      <button
        type="button"
        class="flex w-full items-center justify-between gap-2 text-left"
        [attr.aria-expanded]="aberto()"
        (click)="aberto.update((v) => !v)"
      >
        <span class="flex items-center gap-2 text-xl font-medium text-black">
          <i [class]="icone()" aria-hidden="true"></i>
          {{ titulo() }}
        </span>
        <i [class]="aberto() ? 'pi pi-chevron-up' : 'pi pi-chevron-down'" aria-hidden="true"></i>
      </button>

      @if (aberto()) {
        <ul class="mt-4 space-y-2">
          <li class="flex items-center gap-2">
            <p-checkbox
              [inputId]="chave() + '-todos'"
              [binary]="true"
              [disabled]="semSelecao()"
              [ngModel]="semSelecao()"
              (onChange)="selecionados.set([])"
            />
            <label [for]="chave() + '-todos'" class="text-sm">Todos</label>
          </li>

          @for (opcao of visiveis(); track opcao.valor) {
            <li class="flex items-center gap-2">
              <p-checkbox
                [inputId]="chave() + '-' + opcao.valor"
                [value]="opcao.valor"
                [ngModel]="selecionados()"
                (ngModelChange)="selecionados.set($event)"
              />
              <label [for]="chave() + '-' + opcao.valor" class="text-sm">
                {{ opcao.rotulo }} ({{ opcao.total }})
              </label>
            </li>
          } @empty {
            <li class="text-sm text-muted">Nenhuma opção disponível.</li>
          }
        </ul>

        @if (opcoes().length > limite) {
          <button
            type="button"
            class="mt-3 flex items-center gap-1 text-sm font-medium text-primary-600"
            (click)="expandido.update((v) => !v)"
          >
            {{ expandido() ? 'Mostrar menos' : 'Mais opções' }}
            <i
              [class]="expandido() ? 'pi pi-chevron-up' : 'pi pi-chevron-down'"
              class="text-xs"
              aria-hidden="true"
            ></i>
          </button>
        }
      }
    </section>
  `,
})
export class FiltroGrupo {
  readonly chave = input.required<string>();
  readonly titulo = input.required<string>();
  readonly icone = input.required<string>();
  readonly opcoes = input.required<OpcaoFiltro[]>();
  readonly selecionados = model<string[]>([]);

  protected readonly limite = LIMITE_INICIAL;
  protected readonly aberto = signal(true);
  protected readonly expandido = signal(false);
  protected readonly semSelecao = computed(() => this.selecionados().length === 0);
  protected readonly visiveis = computed(() =>
    this.expandido() ? this.opcoes() : this.opcoes().slice(0, LIMITE_INICIAL),
  );
}
