import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Botao } from '../../../shared/ui/botao';
import { Icone } from '../../../shared/ui/icone';
import { Selo } from '../../../shared/ui/selo';
import { dataPublicacao } from '../pesquisa.filtro';
import { urlAbsoluta } from '../projeto.detalhe';
import { Projeto } from '../projeto.model';

@Component({
  selector: 'app-projeto-card-compacto',
  imports: [DatePipe, RouterLink, Botao, Icone, Selo],
  host: { class: 'block' },
  template: `
    <article class="flex h-full flex-col gap-3 rounded-md border border-divider bg-white p-2">
      @if (projeto().logotipo; as logotipo) {
        <img
          [src]="url(logotipo)"
          [alt]="'Logotipo do projeto ' + projeto().titulo"
          class="aspect-video w-full rounded-md object-cover"
        />
      } @else {
        <div class="flex aspect-video w-full items-center justify-center rounded-md bg-chip text-line" aria-hidden="true">
          <app-icone nome="iconoirPage" tamanho="xl" />
        </div>
      }

      <div class="flex flex-1 flex-col gap-3 px-1 pb-1">
        <h3 class="text-sm font-bold text-violet">{{ projeto().titulo }}</h3>

        @if (plataformas().length > 0) {
          <ul class="flex flex-wrap gap-1">
            @for (nome of plataformas(); track nome) {
              <li>
                <app-selo classe="rounded-full bg-lilac text-violet">
                  @if (ehWeb(nome)) {
                    <app-icone nome="iconoirGlobe" tamanho="xs" />
                  }
                  {{ nome }}
                </app-selo>
              </li>
            }
          </ul>
        }

        <p class="flex items-center gap-2 text-xs text-primary-600">
          <app-icone nome="iconoirCalendar" tamanho="sm" />
          Publicado em {{ data() | date: 'dd/MM/yyyy' }}
        </p>

        <app-botao
          class="mt-auto"
          severidade="success"
          tamanho="small"
          classe="rounded-lg"
          [routerLink]="['/projetos', projeto().id]"
        >
          Ver detalhes
          <app-icone nome="iconoirArrowRight" tamanho="sm" />
        </app-botao>
      </div>
    </article>
  `,
})
export class ProjetoCardCompacto {
  readonly projeto = input.required<Projeto>();

  protected readonly url = urlAbsoluta;
  protected readonly plataformas = computed(() => this.projeto().etapa_atual?.plataformas_nomes ?? []);
  protected readonly data = computed(() => dataPublicacao(this.projeto()));

  protected ehWeb(nome: string): boolean {
    return /web/i.test(nome);
  }
}
