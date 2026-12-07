import { DatePipe } from '@angular/common';
import { Component, input, model, output } from '@angular/core';
import { Dialog } from '@openng/optimus-ui/dialog';
import { EtapaDetalhe } from '../projeto.model';
import { FASE_VISUAL } from '../projeto.visual';

@Component({
  selector: 'app-etapas-dialog',
  imports: [DatePipe, Dialog],
  template: `
    <p-dialog
      [(visible)]="visivel"
      [modal]="true"
      [dismissableMask]="true"
      [draggable]="false"
      styleClass="w-full max-w-2xl rounded-2xl"
    >
      <ng-template #header>
        <div class="flex items-center gap-4">
          <i class="pi pi-clone text-5xl text-black" aria-hidden="true"></i>
          <div>
            <h2 class="text-3xl font-bold text-black">Etapas do projeto</h2>
            <p class="text-muted">Selecione uma etapa do projeto para visualizá-lo</p>
          </div>
        </div>
      </ng-template>

      <ul class="space-y-3 rounded-xl bg-surface p-6">
        @for (etapa of etapas(); track etapa.id; let i = $index) {
          <li>
            <button
              type="button"
              class="flex w-full items-center justify-between gap-4 rounded-lg border-l-4 px-6 py-3 text-left shadow-sm"
              [class]="
                etapa.id === selecionadaId()
                  ? 'border-primary-600 bg-primary-100'
                  : 'border-divider bg-white hover:bg-primary-50'
              "
              [attr.aria-current]="etapa.id === selecionadaId() ? 'true' : null"
              (click)="escolher(etapa)"
            >
              <span class="flex items-center gap-4">
                <i [class]="fase(etapa).icone" class="text-3xl text-black" aria-hidden="true"></i>
                <span class="flex flex-col">
                  <span class="font-medium text-black">
                    Etapa {{ i + 1 }} - {{ fase(etapa).titulo }}
                  </span>
                  <span class="text-center font-semibold text-primary-500">
                    {{ etapa.data_publicacao | date: 'dd/MM/yyyy' }} -
                    {{ etapa.data_finalizacao ? (etapa.data_finalizacao | date: 'dd/MM/yyyy') : 'em andamento' }}
                  </span>
                </span>
              </span>

              @if (etapa.id === atualId()) {
                <span class="flex items-center gap-2 rounded-full bg-primary-300 px-3 py-1 text-sm font-semibold text-ink">
                  <span class="size-3 rounded-full bg-primary-600" aria-hidden="true"></span>
                  Atual
                </span>
              }
            </button>
          </li>
        } @empty {
          <li class="text-muted">Nenhuma etapa cadastrada.</li>
        }
      </ul>
    </p-dialog>
  `,
})
export class EtapasDialog {
  readonly etapas = input.required<EtapaDetalhe[]>();
  readonly atualId = input<number | null>(null);
  readonly selecionadaId = input<number | null>(null);
  readonly visivel = model(false);

  readonly selecionar = output<EtapaDetalhe>();

  protected fase(etapa: EtapaDetalhe) {
    return FASE_VISUAL[etapa.fase];
  }

  protected escolher(etapa: EtapaDetalhe): void {
    this.selecionar.emit(etapa);
    this.visivel.set(false);
  }
}
