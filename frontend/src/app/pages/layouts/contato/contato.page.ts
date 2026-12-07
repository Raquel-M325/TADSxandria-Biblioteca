
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './contato.html'
})
export class ContatoPage {

  nome = '';
  email = '';
  assunto = '';
  mensagem = '';

  enviado = signal(false);
  erroEnvio = signal(false);

  emailValido(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email);
  }

  enviarFormulario(): void {

    this.enviado.set(false);
    this.erroEnvio.set(false);

    if (
      !this.nome.trim() ||
      !this.emailValido() ||
      !this.assunto ||
      !this.mensagem.trim()
    ) {
      this.erroEnvio.set(true);
      return;
    }

    // Por enquanto, o envio é apenas simulado.
    this.enviado.set(true);

    this.nome = '';
    this.email = '';
    this.assunto = '';
    this.mensagem = '';
  }
}