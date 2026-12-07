import { Component, inject, signal, viewChildren, OnInit, effect } from '@angular/core';

import { CaixaCentralComponent } from '../../features/gerencia/componentes/caixa-central.component';
import { InputComponent } from '../../features/gerencia/componentes/input.component';
import { SubmeterProjetoComponent } from '../../features/gerencia/componentes/submeter-projeto.component';
import { CancelarComponent } from '../../features/gerencia/componentes/cancelar.component';
import { PainelUsuarioComponent } from '../../features/gerencia/componentes/painel-usuario.component';
import { MigalhaDePaoComponent } from '../../features/gerencia/componentes/migalha-de-pao.component';

import { ProjetoFacade } from '../../features/gerencia/facades/projeto.facade';
import { ProjetoCadastro } from '../../features/gerencia/models/projeto.model';
import { EtapaProjetoCadastro, FaseProjeto } from '../../features/gerencia/models/etapa-projeto.model';
import { ParticipacaoCadastro } from '../../features/gerencia/models/participacao.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  imports: [
    CaixaCentralComponent,
    InputComponent,
    SubmeterProjetoComponent,
    CancelarComponent,
    PainelUsuarioComponent,
    MigalhaDePaoComponent,
    FormsModule
  ],
  selector: 'app-submissao-projeto',
  templateUrl: './cadastrar-projeto.html'
})
export class CadastrarProjetoPage implements OnInit {

  private facade = inject(ProjetoFacade);
  private router = inject(Router);

  constructor() {
    // Limpa o resultado da submissão anterior
    this.facade.limparEstado();

    effect((onCleanup) => {
      if (this.enviado()) {
        const projetoId = this.facade.projetoCriado()?.id;
        const etapaId = this.facade.etapaCriada()?.id;

        if (projetoId && etapaId) {
          const timeout = setTimeout(() => {
            this.router.navigate([
              '/gerencia2',
              projetoId,
              etapaId
            ]);
          }, 2000);

          onCleanup(() => clearTimeout(timeout));
        }
      }
    });
  }

  // Usuário temporário até implementarmos a autenticação
  private authService = inject(AuthService);

  // Valores internos da etapa
  // "web" é apenas um valor provisório até definirmos a fase inicial.
  private readonly faseInicial: FaseProjeto = 'web';

  // Signals do formulário
  titulo = signal('');
  plataforma = signal<number | null>(null);
  colaboradores = signal<number[]>([]);
  categoria = signal<number | null>(null);
  descricao = signal('');
  resumo = signal('');

  // Signals disponibilizados pelo Facade
  readonly erros = this.facade.erros;
  readonly carregando = this.facade.carregando;
  readonly erroServidor = this.facade.erroServidor;
  readonly enviado = this.facade.sucesso;

  readonly categorias = this.facade.categorias;
  readonly plataformas = this.facade.plataformas;
  readonly colaboradoresDisponiveis = this.facade.colaboradoresDisponiveis;

  readonly carregandoDados = this.facade.carregandoDados;
  readonly erroCarregamento = this.facade.erroCarregamento;

  inputs = viewChildren(InputComponent);

  ngOnInit(): void {
    this.facade.carregarDadosFormulario();
  }

  aoSelecionarItem(item: string): void {
    console.log('Item selecionado:', item);
  }

  private obterDataPublicacao(): string {
    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');

    return `${ano}-${mes}-${dia}`;
  }

  
  submeter(): void {
    // Evita enviar IDs inválidos quando os selects não foram preenchidos.
    const usuario = this.authService.getUser();

    if (!usuario) {
      return;
    }
    if (
      !this.titulo().trim() ||
      !this.descricao().trim() ||
      !this.resumo().trim() ||
      this.categoria() === null ||
      this.plataforma() === null ||
      this.colaboradores().length === 0
    ) {
      return;
    }

    const dadosProjeto: ProjetoCadastro = {
      titulo: this.titulo(),
      descricao: this.descricao(),
      resumo: this.resumo(),
      usuario_id: usuario.id,
      categoria_principal_id: this.categoria()!
    };

    const dadosEtapa: EtapaProjetoCadastro = {
      orientador: usuario.id,
      fase: this.faseInicial,
      status: 'andamento',
      plataformas: [this.plataforma()!],
      tecnologias: [1],
      data_publicacao: this.obterDataPublicacao()
    };

    const participacoes: ParticipacaoCadastro[] =
      this.colaboradores().map(usuarioId => ({
        usuario: usuarioId,
        ativo: true,
        tipo: 'orientando'
      }));

    this.facade.submeterCompleto(
      dadosProjeto,
      dadosEtapa,
      participacoes
    );
  }

  limparCampos(): void {
    this.titulo.set('');
    this.plataforma.set(null);
    this.colaboradores.set([]);
    this.categoria.set(null);
    this.descricao.set('');
    this.resumo.set('');

    this.inputs().forEach(campo => campo.resetar());

    this.facade.limparEstado();
  }
}