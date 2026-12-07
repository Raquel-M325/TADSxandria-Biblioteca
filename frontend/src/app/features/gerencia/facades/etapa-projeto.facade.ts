
import { Injectable, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import {
  EtapaProjetoAtualizacao,
  EtapaProjetoResposta
} from '../models/etapa-projeto.model';

import { EtapaProjetoService } from '../services/etapa-projeto.service';

import {
  EtapaProjetoValidator,
  ErrosEtapa
} from '../validators/etapa-projeto.validator';

@Injectable({
  providedIn: 'root'
})
export class EtapaProjetoFacade {

  // Serviço
  private etapaService = inject(EtapaProjetoService);

  // Estados da operação
  carregando = signal(false);
  erros = signal<ErrosEtapa>({});
  sucesso = signal(false);
  erroServidor = signal<string | null>(null);

  etapaAtualizada = signal<EtapaProjetoResposta | null>(null);

  atualizar(
    projetoId: number,
    etapaId: number,
    dados: EtapaProjetoAtualizacao
  ): void {

    // Limpa os estados anteriores
    this.erros.set({});
    this.erroServidor.set(null);
    this.sucesso.set(false);
    this.etapaAtualizada.set(null);

    // Validação
    const errosValidacao =
      EtapaProjetoValidator.validarAtualizacao(dados);

    if (Object.keys(errosValidacao).length > 0) {
      this.erros.set(errosValidacao);
      return;
    }

    // Inicia o envio
    this.carregando.set(true);

    this.etapaService.atualizar(
      projetoId,
      etapaId,
      dados
    ).subscribe({

      next: etapa => {
        this.etapaAtualizada.set(etapa);
        this.sucesso.set(true);
        this.carregando.set(false);
      },

      error: (erro: HttpErrorResponse) => {
        console.error('Erro ao atualizar etapa:', erro);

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
      }

      if (typeof resposta.detail === 'string') {
        this.erroServidor.set(resposta.detail);
        return;
      }

      if (Object.keys(errosBackend).length > 0) {
        this.erros.set(errosBackend as ErrosEtapa);
        return;
      }
    }

    this.erroServidor.set(
      'Não foi possível atualizar a etapa. Tente novamente.'
    );
  }

  limparEstado(): void {
    this.carregando.set(false);
    this.erros.set({});
    this.sucesso.set(false);
    this.erroServidor.set(null);
    this.etapaAtualizada.set(null);
  }
}
