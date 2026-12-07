import { Component, computed, input, model } from '@angular/core';
import { Icone, TamanhoIcone } from './icone';

/**
 * Nota em estrelas amarelas. Com `somenteLeitura` só exibe; sem ela, cada estrela é clicável.
 *
 * <app-estrelas [valor]="4" somenteLeitura />
 * <app-estrelas [(valor)]="nota" tamanho="xl" />
 */
@Component({
  selector: 'app-estrelas',
  imports: [Icone],
  host: {
    class: 'inline-flex items-center gap-1',
    '[attr.role]': 'somenteLeitura() ? "img" : null',
    '[attr.aria-label]': 'somenteLeitura() ? valor() + " de " + maximo() + " estrelas" : null',
  },
  template: `
    @for (posicao of posicoes(); track posicao) {
      @if (somenteLeitura()) {
        <app-icone
          nome="iconoirStar"
          [tamanho]="tamanho()"
          [class]="posicao <= valor() ? 'text-gold' : 'text-divider'"
        />
      } @else {
        <button
          type="button"
          class="cursor-pointer rounded-sm"
          [attr.aria-label]="posicao + (posicao === 1 ? ' estrela' : ' estrelas')"
          [attr.aria-pressed]="posicao <= valor()"
          (click)="valor.set(posicao)"
        >
          <app-icone
            nome="iconoirStar"
            [tamanho]="tamanho()"
            [class]="posicao <= valor() ? 'text-gold' : 'text-divider'"
          />
        </button>
      }
    }
  `,
})
export class Estrelas {
  readonly valor = model(0);
  readonly maximo = input(5);
  readonly somenteLeitura = input(false);
  readonly tamanho = input<TamanhoIcone>('md');

  protected readonly posicoes = computed(() =>
    Array.from({ length: this.maximo() }, (_, i) => i + 1),
  );
}
