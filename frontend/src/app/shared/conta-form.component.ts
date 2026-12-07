
import { Component, output, signal, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Message, MessageModule } from '@openng/optimus-ui/message';
import { CheckboxModule } from '@openng/optimus-ui/checkbox';
import {
  form,
  FormField,
  email,
  required,
  minLength,
  maxLength,
  submit,
} from '@angular/forms/signals';

import { CadastraContaSubmit } from '../features/cadastra-conta/cadastra-conta.model';
import { LoginModel } from '../features/login/login.model';
import { RecuperarSenhaSubmit } from '../features/recuperar-senha/recuperar-senha.model';

import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { ButtonModule } from '@openng/optimus-ui/button';

interface ContaFormModel {
  nome: string;
  email: string;
  senha: string;
  novaSenha: string;
  confirmarNovaSenha: string;
  pendente_aprovacao_orientador: boolean;
}

@Component({
  selector: 'app-conta-form',
  imports: [
    FormField,
    RouterLink,
    InputTextModule,
    ButtonModule,
    MessageModule,
    CheckboxModule,
  ], 
  
template: `
  <form class="w-full max-w-[420px]" (submit)="saveConta($event)">

    <h2 class="flex items-center gap-2 font-orbitron font-bold text-[24px] md:text-[30px] mb-4">
      
      @if (modo() === 'recuperar-senha') {
        <img src="/imgs/icone_chave.svg" alt="Ícone de recuperação de senha" class="h-14 w-14 md:h-20 md:w-20">
      } @else {
        <img src="/imgs/conta.svg" alt="Ícone da conta" class="h-14 w-14 md:h-20 md:w-20">
      }
    

      @if (modo() === 'cadastro') {
        Crie sua Conta!
      } @else if (modo() === 'login') {
        Faça seu Login!
      } @else {
        Recuperar Senha 
      }
    </h2>

    @if (erro()) {
      <p-message severity="error" class="mb-3">
        {{ erro() }}
      </p-message>
    }

    @if (erroConfirmacao()) {
     <p-message severity="error" class="mb-3">
        {{ erroConfirmacao() }}
      </p-message>
    }

    <!-- NOME: SOMENTE CADASTRO -->
    @if (modo() === 'cadastro') {
      <label for="nome" class="font-exo text-xl pl-3">
        Nome <small class="text-red-600">*</small>
      </label>
      <br>

      <input
        pInputText
        id="nome"
        type="text"
        placeholder="Digite seu nome..."
        [formField]="ContaForm.nome"
        class="block w-full"
      />
      <br><br>
    }

    <!-- EMAIL: TODOS OS MODOS -->
    <label for="email" class="font-exo text-xl pl-3">
      E-mail <small class="text-red-600">*</small>
    </label>

    <input
      pInputText
      id="email"
      type="email"
      placeholder="Digite seu e-mail..."
      [formField]="ContaForm.email"
      class="block w-full"
    />


    @if (modo() === 'cadastro' || modo() === 'recuperar-senha') {
      <p class="text-gray-900 font-exo text-sm pl-3 pt-2">
        Digite seu email completo. Ex: fulano01@email.com
      </p>
    }

    <br>


    <!-- SENHA: CADASTRO E LOGIN -->
    <br>
    @if (modo() !== 'recuperar-senha') {
      <label for="senha" class="font-exo text-xl pl-3">
        Senha <small class="text-red-600">*</small>
      </label>
      <br>

      <input
        pInputText
        id="senha"
        type="password"
        placeholder="Digite sua senha..."
        [formField]="ContaForm.senha"
        class="block w-full"
      />

      

      @if (modo() === 'cadastro') {
        <p class="text-gray-900 font-exo text-sm pl-3 pt-2">
          Senha de 8 caracteres, use números e símbolos. Ex: @, #, %
        </p>

        <br>

        <div class="mt-2 mb-5">
          <label class="flex items-center gap-2 font-exo text-sm cursor-pointer">
            <p-checkbox
              [binary]="true"
              [formField]="ContaForm.pendente_aprovacao_orientador"
            />
            Solicitar para ser Orientador
          </label>

          <p class="text-gray-600 font-exo text-xs pl-6 pt-1">
            Sua solicitação será enviada para aprovação de um administrador.
          </p>
        </div>
      }

      <br><br>
    }

    <!-- NOVA SENHA: SOMENTE RECUPERAÇÃO -->
    @if (modo() === 'recuperar-senha') {
      <label for="novaSenha" class="font-exo text-xl pl-3">
        Nova senha <small class="text-red-600">*</small>
      </label>
      <br>

      <input
        pInputText
        id="novaSenha"
        type="password"
        placeholder="Digite sua nova senha..."
        [formField]="ContaForm.novaSenha"
        class="block w-full"
      />

      <p class="text-gray-900 font-exo text-sm pl-3 pt-2">
        Senha de 8 caracteres, use números e símbolos. Ex: @, #, %
      </p>
      

      <br>

      <label for="confirmarNovaSenha" class="font-exo text-xl pl-3">
        Confirmar nova senha <small class="text-red-600">*</small>
      </label>
      <br>

      <input
        pInputText
        id="confirmarNovaSenha"
        type="password"
        placeholder="Confirme sua nova senha..."
        [formField]="ContaForm.confirmarNovaSenha"
        class="block w-full"
      />

      <p class="text-gray-900 font-exo text-sm pl-3 pt-2">
        Digite novamente sua nova senha.
      </p>

      <br><br>
    }

    <!-- BOTÃO OU MENSAGEM DE SUCESSO -->
    <div class="flex justify-center">

      @if (sucesso()) {
        <div class="bg-[#14D81A] rounded-lg pt-4 pl-4 pr-4">
          <p class="text-white font-exo font-bold text-center mb-4">
            {{ sucesso() }}
            <img src="/imgs/ok.svg" alt="Ícone de sucesso" class="w-6 h-6 inline-block ml-2">
          </p>
        </div>
      } @else {
        <button 
          pButton
          type="submit"
          class="!bg-[#286D03] !text-white !border-[#286D03] hover:!bg-[#205503] font-bold"
        >
          @if (modo() === 'cadastro') {
            Criar Conta
          } @else if (modo() === 'login') {
            Acessar
          } @else {
            Alterar Senha
          }

          <img src="/imgs/seta.svg" alt="" class="w-4 h-4" />
        </button>
      }

    </div>

    <br>

    <!-- LINKS DO CADASTRO -->
    @if (modo() === 'cadastro') {
      <hr class="border-1 border-black w-1/2 mx-auto">

      <p class="text-center font-exo pt-3">
        Possui uma conta?
      </p>

      <p class="text-[#89449F] font-exo font-semibold text-center underline">
        <a routerLink="/login">Faça login!</a>
      </p>
    }

    <!-- LINKS DO LOGIN -->
    @if (modo() === 'login') {
      <p class="text-[#89449F] font-exo font-semibold text-center underline">
        <a routerLink="/recuperar-senha">Esqueceu sua senha?</a>
      </p>

      <br>

      <hr class="border-1 border-black w-1/2 mx-auto">

      <p class="text-center font-exo pt-3">
        Não tem conta?
      </p>

      <p class="text-[#286D03] font-exo font-semibold text-center underline">
        <a routerLink="/cadastra-conta">Cadastre-se!</a>
      </p>

      <br>

      <hr class="border-1 border-black w-1/2 mx-auto">

      <p class=" pt-5 text-[#89449F] font-exo font-semibold text-center underline">
        <img src="/imgs/google.svg" alt="Google" class="w-6 h-6 inline-block mr-2">
        <a routerLink="/cadastra_conta">Fazer login com o Google</a>
      </p>

      <p class=" pt-3 text-[#89449F] font-exo font-semibold text-center underline">
        <img src="/imgs/github.svg" alt="Github" class="w-6 h-6 inline-block mr-2">
        <a routerLink="/cadastra_conta">Fazer login com o Github</a>
      </p>

      <p class=" pt-3 pr-2 text-[#89449F] font-exo font-semibold text-center underline">
        <img src="/imgs/suap.svg" alt="SUAP" class="w-6 h-6 inline-block mr-2">
        <a routerLink="/cadastra_conta">Fazer login com o SUAP</a>
      </p>

    }

    <!-- LINK DA RECUPERAÇÃO -->
    @if (modo() === 'recuperar-senha') {
      
      <div class="flex justify-center gap-8">

        <div class="text-center">
          <hr class="border-1 border-black w-full">
          <p class="font-exo pt-3">
            Possui uma conta?
          </p>
          <p class="text-[#89449F] font-exo font-semibold underline">
            <a routerLink="/login">Faça login</a>
          </p>
        </div>

        <div class="text-center">
          <hr class="border-1 border-black w-full">
          <p class="font-exo pt-3">
            Não tem conta?
          </p>
          <p class="text-[#89449F] font-exo font-semibold underline">
            <a routerLink="/cadastra-conta">Cadastre-se!</a>
          </p>
        </div>

      </div>
    }

  </form>
`,

})
export class ContaForm {

  readonly sucesso = input('');

  readonly modo = input<'cadastro' | 'login' | 'recuperar-senha'>('login');

  readonly cadastro = output<CadastraContaSubmit>();
  readonly login = output<LoginModel>();
  readonly recuperar = output<RecuperarSenhaSubmit>();

  readonly erro = input('');

  protected readonly erroConfirmacao = signal('');

  private readonly contaModel = signal<ContaFormModel>({
    nome: '',
    email: '',
    senha: '',
    novaSenha: '',
    confirmarNovaSenha: '',
    pendente_aprovacao_orientador: false,
  });

  protected readonly ContaForm = form(
    this.contaModel,
    (schema) => {

      // VALIDAÇÕES DO CADASTRO
      required(schema.nome, {
        message: 'O nome é obrigatório.',
        when: () => this.modo() === 'cadastro',
      });

      maxLength(schema.nome, 100, {
        message: 'Máximo de 100 caracteres.',
        when: () => this.modo() === 'cadastro',
      });

      // VALIDAÇÕES DO EMAIL
      required(schema.email, {
        message: 'O e-mail é obrigatório.',
      });

      email(schema.email, {
        message: 'Informe um e-mail válido.',
      });

      // VALIDAÇÕES DA SENHA DO LOGIN E CADASTRO
      required(schema.senha, {
        message: 'A senha é obrigatória.',
        when: () =>
          this.modo() === 'cadastro' || this.modo() === 'login',
      });

      minLength(schema.senha, 8, {
        message: 'A senha deve ter pelo menos 8 caracteres.',
        when: () => this.modo() === 'cadastro' || this.modo() === 'login' ,
      });

      // VALIDAÇÕES DA RECUPERAÇÃO DE SENHA
      required(schema.novaSenha, {
        message: 'A nova senha é obrigatória.',
        when: () => this.modo() === 'recuperar-senha',
      });

      minLength(schema.novaSenha, 8, {
        message: 'A senha deve ter pelo menos 8 caracteres.',
        when: () => this.modo() === 'recuperar-senha',
      });

      required(schema.confirmarNovaSenha, {
        message: 'Confirme sua nova senha.',
        when: () => this.modo() === 'recuperar-senha',
      });

    },
  );

  protected saveConta(event: Event) {
    event.preventDefault();

    this.erroConfirmacao.set('');

    if (
      (this.modo() === 'login' || this.modo() === 'cadastro') &&
      this.ContaForm.senha().invalid()
    ) {
      this.erroConfirmacao.set(
        'A senha deve ter pelo menos 8 caracteres.'
      );
      return;
    }

    if (this.modo() === 'recuperar-senha') {
      if (this.ContaForm.novaSenha().invalid()) {
        this.erroConfirmacao.set(
          'A senha deve ter pelo menos 8 caracteres.'
        );
        return;
      }
    } else if (this.ContaForm.senha().invalid()) {
      this.erroConfirmacao.set(
        'A senha deve ter pelo menos 8 caracteres.'
      );
      return;
    }

    submit(this.ContaForm, async () => {

      const dados = this.ContaForm().value();

      if (this.modo() === 'cadastro') {

        this.cadastro.emit({
          nome: dados.nome,
          email: dados.email,
          senha: dados.senha,
          pendente_aprovacao_orientador: dados.pendente_aprovacao_orientador,
        });

      } else if (this.modo() === 'login') {

        this.login.emit({
          email: dados.email,
          senha: dados.senha,
        });

      } else {

        if (dados.novaSenha !== dados.confirmarNovaSenha) {
          this.erroConfirmacao.set('As senhas não coincidem.');
          return;
        }

        this.recuperar.emit({
          email: dados.email,
          novaSenha: dados.novaSenha,
          confirmarNovaSenha: dados.confirmarNovaSenha,
        });

      }

    });
  }
}