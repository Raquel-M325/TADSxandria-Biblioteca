
import {
  EtapaProjetoAtualizacao,
  FaseProjeto,
  StatusEtapa
} from '../models/etapa-projeto.model';

export type ErrosEtapa = Partial<
  Record<keyof EtapaProjetoAtualizacao, string>
>;

export class EtapaProjetoValidator {

  static validarAtualizacao(
    dados: EtapaProjetoAtualizacao
  ): ErrosEtapa {

    const erros: ErrosEtapa = {};

    // Orientador
    if (
      dados.orientador !== undefined &&
      (!Number.isInteger(dados.orientador) || dados.orientador <= 0)
    ) {
      erros.orientador = 'Selecione um orientador válido.';
    }

    // Fase
    const fases: FaseProjeto[] = [
      'web',
      'distribuido',
      'corporativo'
    ];

    if (
      dados.fase !== undefined &&
      !fases.includes(dados.fase)
    ) {
      erros.fase = 'Selecione uma fase válida.';
    }

    // Status
    const statusValidos: StatusEtapa[] = [
      'andamento',
      'finalizado',
      'abandonado'
    ];

    if (
      dados.status !== undefined &&
      !statusValidos.includes(dados.status)
    ) {
      erros.status = 'Selecione um status válido.';
    }

    // Tecnologias
    if (
      dados.tecnologias?.some(
        id => !Number.isInteger(id) || id <= 0
      )
    ) {
      erros.tecnologias = 'Uma ou mais tecnologias são inválidas.';
    }

    // Plataformas
    if (
      dados.plataformas?.some(
        id => !Number.isInteger(id) || id <= 0
      )
    ) {
      erros.plataformas = 'Uma ou mais plataformas são inválidas.';
    }

    // Data de finalização
    if (
      dados.data_finalizacao &&
      Number.isNaN(Date.parse(dados.data_finalizacao))
    ) {
      erros.data_finalizacao = 'Informe uma data de finalização válida.';
    }

    return erros;
  }
}
