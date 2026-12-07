
import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import { LoginService } from '../login.service';
import { LoginModel } from '../login.model';
import { ContaForm } from '../../../shared/conta-form.component';
import { AuthService } from '../../../core/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login-create',
  imports: [ContaForm],
  template: `
    <app-conta-form
      modo="login"
      [erro]="erro()"
      (login)="save($event)"
    />
  `,
})
export class LoginCreate {
  private readonly service = inject(LoginService);

  protected readonly erro = signal('');

  private readonly authService = inject(AuthService);

  private readonly router = inject(Router);

  private readonly route = inject(ActivatedRoute);

  save(payload: LoginModel) {
    this.erro.set('');

    this.service.login(payload).subscribe({
      next: (response) => {
        this.authService.login(response.token, response.usuario);
        if (response.usuario.perfil === 'administrador') {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (err: HttpErrorResponse) => {
        let mensagem = 'E-mail ou senha inválidos.';

        if (typeof err.error === 'string') {
          mensagem = err.error;
        } else if (err.error?.erro) {
          mensagem = err.error.erro;
        } else if (err.error?.email) {
          mensagem = err.error.email[0];
        }

        this.erro.set(mensagem);
      },
    });
  }

  constructor() {
    const mensagem = this.route.snapshot.queryParamMap.get('mensagem');

    if (mensagem) {
      this.erro.set(mensagem);
    }
  }
}
