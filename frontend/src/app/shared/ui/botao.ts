import { Component, input, output } from '@angular/core';
import { Button } from '@openng/optimus-ui/button';

export type VarianteBotao = 'outlined' | 'text';
export type SeveridadeBotao = 'secondary' | 'success' | 'info' | 'warn' | 'help' | 'danger' | 'contrast';
export type TamanhoBotao = 'small' | 'large';

/**
 * Botão do Optimus com conteúdo livre: o que vai entre as tags (texto, ícones...) é o conteúdo.
 *
 * <app-botao severidade="success" classe="rounded-lg" (clique)="salvar()">
 *   <app-icone nome="iconoirCheckCircle" /> Salvar
 * </app-botao>
 */
@Component({
  selector: 'app-botao',
  imports: [Button],
  host: { '[class]': 'blocoCompleto() ? "block w-full" : "inline-flex"' },
  template: `
    <p-button
      [type]="tipo()"
      [variant]="variante()"
      [severity]="severidade()"
      [size]="tamanho()"
      [disabled]="desabilitado()"
      [loading]="carregando()"
      [fluid]="blocoCompleto()"
      [styleClass]="classe()"
      [ariaLabel]="rotuloAcessivel()"
      (onClick)="clique.emit($event)"
    >
      <ng-content />
    </p-button>
  `,
})
export class Botao {
  readonly tipo = input<'button' | 'submit' | 'reset'>('button');
  readonly variante = input<VarianteBotao>();
  readonly severidade = input<SeveridadeBotao>();
  readonly tamanho = input<TamanhoBotao>();
  readonly desabilitado = input(false);
  readonly carregando = input(false);
  readonly blocoCompleto = input(false);
  /** Classes (Tailwind) aplicadas ao <button> interno. */
  readonly classe = input('');
  /** Obrigatório quando o botão só tem ícone. */
  readonly rotuloAcessivel = input<string>();

  readonly clique = output<MouseEvent>();
}
