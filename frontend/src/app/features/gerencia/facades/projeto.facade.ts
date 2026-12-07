
import { Injectable, signal, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import { ProjetoCadastro, ProjetoResposta } from '../models/projeto.model';
import { ProjetoService } from '../services/projeto.service';
import { ProjetoValidator, ErrosProjeto } from '../validators/projeto.validator';

import { computed } from '@angular/core';
import { forkJoin, from, EMPTY, catchError, concatMap, finalize, switchMap, tap, toArray} from 'rxjs';


import { Categoria } from '../models/categoria.model';
import { Plataforma } from '../models/plataforma.model';
import { Usuario } from '../models/usuario.model';
import { EtapaProjetoCadastro, EtapaProjetoResposta} from '../models/etapa-projeto.model';
import { ParticipacaoCadastro, ParticipacaoResposta } from '../models/participacao.model';

import { CategoriaService } from '../services/categoria.service';
import { PlataformaService } from '../services/plataforma.service';
import { UsuarioService } from '../services/usuario.service';
import { EtapaProjetoService } from '../services/etapa-projeto.service';
import { ParticipacaoService } from '../services/participacao.service';

@Injectable({
  providedIn: 'root'
})
export class ProjetoFacade {

  // INJECTS
  private projetoService = inject(ProjetoService);
  private categoriaService = inject(CategoriaService);
  private plataformaService = inject(PlataformaService);
  private usuarioService = inject(UsuarioService);
  private etapaProjetoService = inject(EtapaProjetoService);
  private participacaoService = inject(ParticipacaoService);

  // Usuairos, categorias, plataformas \\
  categorias = signal<Categoria[]>([]);
  plataformas = signal<Plataforma[]>([]);
  usuarios = signal<Usuario[]>([]);

  // Somente usuários com perfil comum podem ser colaboradores
  colaboradoresDisponiveis = computed(() =>
    this.usuarios().filter(usuario => usuario.perfil === 'comum')
  );

  // Estado do carregamento inicial
  carregandoDados = signal(false);
  erroCarregamento = signal<string | null>(null);
  // Usuairos, categorias, plataformas \\

  // Etapa projeto, participacao \\
  etapaCriada = signal<EtapaProjetoResposta | null>(null);
  participacoesCriadas = signal<ParticipacaoResposta[]>([]);

  // Erros separados por operação
  errosEtapa = signal<Record<string, string>>({});
  errosParticipacoes = signal<Record<number, string>>({});
  // Etapa projeto, participacao \\

  // Estados da operação
  carregando = signal(false);
  erros = signal<ErrosProjeto>({});
  sucesso = signal(false);
  erroServidor = signal<string | null>(null);
  projetoCriado = signal<ProjetoResposta | null>(null);

  cadastrar(dados: ProjetoCadastro): void {
    console.log('3. Facade recebeu os dados:', dados);
    // Limpa os estados da operação anterior
    this.erros.set({});
    this.erroServidor.set(null);
    this.sucesso.set(false);
    this.projetoCriado.set(null);

    // Validação dos dados
    const errosValidacao = ProjetoValidator.validar(dados);

    console.log('4. Resultado da validação:', errosValidacao);

    if (Object.keys(errosValidacao).length > 0) {
      this.erros.set(errosValidacao);
      return;
    }

    console.log('5. Chamando ProjetoService...');

    // Inicia o envio
    this.carregando.set(true);

    this.projetoService.cadastrar(dados).subscribe({

      next: (projeto) => {
        console.log('6. Projeto cadastrado:', projeto);
        this.projetoCriado.set(projeto);
        this.sucesso.set(true);
        this.carregando.set(false);
      },

      error: (erro: HttpErrorResponse) => {
        console.error('Erro na requisição:', erro);
        this.tratarErroServidor(erro);
        this.carregando.set(false);
      }

    });
  }

  private tratarErroServidor(erro: HttpErrorResponse): void {

    const resposta = erro.error;

    if (resposta && typeof resposta === 'object') {

      const errosBackend: Record<string, string> = {};

      for (const [campo, mensagem] of Object.entries(resposta)) {

        if (Array.isArray(mensagem)) {
          errosBackend[campo] = mensagem.join(' ');
        } else if (typeof mensagem === 'string') {
          errosBackend[campo] = mensagem;
        }
        if (typeof resposta?.detail === 'string') {
          this.erroServidor.set(resposta.detail);
          return;
        }

      }

      // Se forem erros de campos, apresenta-os no formulário
      if (Object.keys(errosBackend).length > 0) {
        this.erros.set(errosBackend as ErrosProjeto);
        return;
      }
    }

    this.erroServidor.set(
      'Não foi possível cadastrar o projeto. Tente novamente.'
    );
  }

  limparEstado(): void {
    this.carregando.set(false);
    this.erros.set({});
    this.errosEtapa.set({});
    this.errosParticipacoes.set({});
    this.sucesso.set(false);
    this.erroServidor.set(null);
    this.projetoCriado.set(null);
    this.etapaCriada.set(null);
    this.participacoesCriadas.set([]);
  }


  carregarDadosFormulario(): void {
    this.carregandoDados.set(true);
    this.erroCarregamento.set(null);

    forkJoin({
      categorias: this.categoriaService.listar(),
      plataformas: this.plataformaService.listar(),
      usuarios: this.usuarioService.listar()
    }).subscribe({
      next: (dados) => {
        this.categorias.set(dados.categorias);
        this.plataformas.set(dados.plataformas);
        this.usuarios.set(dados.usuarios);

        this.carregandoDados.set(false);
      },
      error: (erro) => {
        console.error('Erro ao carregar dados do formulário:', erro);

        this.erroCarregamento.set(
          'Não foi possível carregar os dados do formulário.'
        );

        this.carregandoDados.set(false);
      }
    });
  }

  submeterCompleto(
    dadosProjeto: ProjetoCadastro,
    dadosEtapa: EtapaProjetoCadastro,
    participacoes: ParticipacaoCadastro[]
  ): void {

    // Limpa os estados da submissão anterior
    this.erros.set({});
    this.errosEtapa.set({});
    this.errosParticipacoes.set({});
    this.erroServidor.set(null);

    this.sucesso.set(false);
    this.projetoCriado.set(null);
    this.etapaCriada.set(null);
    this.participacoesCriadas.set([]);

    // Validação do projeto
    const errosValidacao = ProjetoValidator.validar(dadosProjeto);

    if (Object.keys(errosValidacao).length > 0) {
      this.erros.set(errosValidacao);
      return;
    }

    this.carregando.set(true);

    let operacao: 'projeto' | 'etapa' | 'participacao' = 'projeto';
    let usuarioAtual: number | null = null;

    this.projetoService.cadastrar(dadosProjeto).pipe(

      // 1. Projeto criado
      tap(projeto => {
        this.projetoCriado.set(projeto);
        operacao = 'etapa';
      }),

      // 2. Criar etapa usando o ID do projeto
      switchMap(projeto =>
        this.etapaProjetoService.cadastrar(
          projeto.id,
          dadosEtapa
        ).pipe(

          tap(etapa => {
            this.etapaCriada.set(etapa);
            operacao = 'participacao';
          }),

          // 3. Criar cada participação usando o ID da etapa
          switchMap(etapa =>
            from(participacoes).pipe(

              concatMap(participacao => {
                usuarioAtual = participacao.usuario;

                return this.participacaoService.cadastrar(
                  projeto.id,
                  etapa.id,
                  participacao
                );
              }),

              toArray(),

              tap(respostas => {
                this.participacoesCriadas.set(respostas);
              })
            )
          )
        )
      ),

      // Só chega aqui se todas as operações forem concluídas
      tap(() => {
        this.sucesso.set(true);
      }),

      catchError((erro: HttpErrorResponse) => {

        if (operacao === 'projeto') {
          this.tratarErroServidor(erro);

        } else if (operacao === 'etapa') {
          this.errosEtapa.set(this.extrairErros(erro));

          if (Object.keys(this.errosEtapa()).length === 0) {
            this.erroServidor.set(
              'Não foi possível cadastrar a etapa do projeto.'
            );
          }

        } else {
          if (usuarioAtual !== null) {
            const erros = this.extrairErros(erro);

            const mensagem =
              erros['detail'] ??
              erros['non_field_errors'] ??
              (Object.values(erros).filter(Boolean).join(' ') ||
              'Não foi possível cadastrar a participação.');

            this.errosParticipacoes.update(atuais => ({
              ...atuais,
              [usuarioAtual!]: mensagem
            }));
          } else {
            this.erroServidor.set(
              'Não foi possível cadastrar as participações.'
            );
          }
        }

        return EMPTY;
      }),

      finalize(() => {
        this.carregando.set(false);
      })

    ).subscribe();
  }

  private extrairErros(
    erro: HttpErrorResponse
  ): Record<string, string> {

    const resposta = erro.error;
    const erros: Record<string, string> = {};

    if (resposta && typeof resposta === 'object') {
      for (const [campo, mensagem] of Object.entries(resposta)) {

        if (Array.isArray(mensagem)) {
          erros[campo] = mensagem.join(' ');

        } else if (typeof mensagem === 'string') {
          erros[campo] = mensagem;
        }
      }
    }

    return erros;
  }

  atualizar(
    projetoId: number,
    dados: Omit<ProjetoCadastro, 'usuario_id'>
  ): void {

    this.erros.set({});
    this.erroServidor.set(null);
    this.sucesso.set(false);
    this.projetoCriado.set(null);

    const errosValidacao =
      ProjetoValidator.validarAtualizacao(dados);

    if (Object.keys(errosValidacao).length > 0) {
      this.erros.set(errosValidacao);
      return;
    }

    this.carregando.set(true);

    this.projetoService.atualizar(projetoId, dados).subscribe({

      next: projeto => {
        this.projetoCriado.set(projeto);
        this.sucesso.set(true);
        this.carregando.set(false);
      },

      error: (erro: HttpErrorResponse) => {
        console.error('Erro ao atualizar projeto:', erro);
        this.tratarErroServidor(erro);
        this.carregando.set(false);
      }

    });
  }
}
