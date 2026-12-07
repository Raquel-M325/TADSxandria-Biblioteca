
import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import { RecuperarSenhaService } from '../recuperar-senha.service';
import { RecuperarSenhaSubmit } from '../recuperar-senha.model';
import { ContaForm } from '../../../shared/conta-form.component';

@Component({
  selector: 'app-recuperar-senha-update',
  imports: [ContaForm],
  template: `
    <app-conta-form
      modo="recuperar-senha"
      [erro]="erro()"
      [sucesso]="sucesso()"
      (recuperar)="save($event)"
    />
  `,
})
export class RecuperarSenhaUpdatePage {
  private readonly service = inject(RecuperarSenhaService);

  protected readonly erro = signal('');
  protected readonly sucesso = signal('');

  save(payload: RecuperarSenhaSubmit) {
    this.erro.set('');
    this.sucesso.set('');

    this.service.update(payload).subscribe({
      next: () => this.sucesso.set('SENHA ALTERADA COM SUCESSO!'),
      error: (err: HttpErrorResponse) => {
        const resposta = err.error;
        let mensagem = 'Erro ao recuperar a senha.';

        if (typeof resposta === 'string') {
          mensagem = resposta;
        } else if (resposta?.erro) {
          mensagem = resposta.erro;
        } else if (resposta?.detail) {
          mensagem = resposta.detail;
        } else if (resposta?.email) {
          mensagem = resposta.email[0];
        }

        this.erro.set(mensagem);
      },
    });
  }
}
