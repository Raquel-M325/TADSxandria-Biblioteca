
import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import { CadastraContaService } from '../cadastra-conta.service';
import { CadastraContaSubmit } from '../cadastra-conta.model';
import { ContaForm } from '../../../shared/conta-form.component';

@Component({
  selector: 'app-cadastra-conta-create-page',
  imports: [ContaForm],
  template: `
    <app-conta-form
      modo="cadastro"
      [erro]="erro() ?? ''"
      [sucesso]="sucesso() ?? ''"
      (cadastro)="save($event)"
    />
  `,
})
export class CadastraContaCreatePage {
  private readonly service = inject(CadastraContaService);

  protected readonly erro = signal<string | null>(null);
  protected readonly sucesso = signal<string | null>(null);

  save(payload: CadastraContaSubmit) {
    this.erro.set(null);
    this.sucesso.set(null);

    this.service.create(payload).subscribe({
      next: () => this.sucesso.set('CADASTRADO COM SUCESSO!'),
      error: (err: HttpErrorResponse) => {
        const resposta = err.error;
        let mensagem = 'Erro ao cadastrar conta.';

        if (typeof resposta === 'string') {
          mensagem = resposta;
        } else if (resposta?.erro) {
          mensagem = resposta.erro;
        } else if (resposta?.detail) {
          mensagem = resposta.detail;
        } else if (resposta && typeof resposta === 'object') {
          const primeiroCampo = Object.values(resposta)[0];

          if (Array.isArray(primeiroCampo)) {
            mensagem = primeiroCampo[0];
          } else if (primeiroCampo) {
            mensagem = String(primeiroCampo);
          }
        }

        this.erro.set(String(mensagem));
      },
    });
  }
}
