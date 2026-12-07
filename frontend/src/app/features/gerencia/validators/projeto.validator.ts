
import { ProjetoCadastro } from '../models/projeto.model';

export type ErrosProjeto = Partial<
  Record<keyof ProjetoCadastro, string>
>;

export class ProjetoValidator {

  static validar(dados: ProjetoCadastro): ErrosProjeto {

    const erros: ErrosProjeto = {};

    // Título
    const titulo = dados.titulo?.trim() ?? '';

    if (!titulo) {
      erros.titulo = 'O título é obrigatório.';
    } else if (titulo.length < 2) {
      erros.titulo = 'O título deve possuir pelo menos dois caracteres.';
    } else if (titulo.length > 255) {
      erros.titulo = 'O título não pode ultrapassar 255 caracteres.';
    }

    // Descrição
    const descricao = dados.descricao?.trim() ?? '';

    if (!descricao) {
      erros.descricao = 'A descrição é obrigatória.';
    } else if (descricao.length > 500) {
      erros.descricao = 'A descrição não pode ultrapassar 500 caracteres.';
    }

    // Resumo
    const resumo = dados.resumo?.trim() ?? '';

    if (!resumo) {
      erros.resumo = 'O resumo é obrigatório.';
    } else if (resumo.length > 2000) {
      erros.resumo = 'O resumo não pode ultrapassar 2000 caracteres.';
    }

    // Usuário responsável
    if (!Number.isInteger(dados.usuario_id) || dados.usuario_id <= 0) {
      erros.usuario_id = 'Usuário inválido.';
    }

    // Categoria principal
    if (
      !Number.isInteger(dados.categoria_principal_id) ||
      dados.categoria_principal_id <= 0
    ) {
      erros.categoria_principal_id = 'Selecione uma categoria principal.';
    }

    // Categorias secundárias
    if (
      dados.categorias_secundarias_ids?.some(
        id => !Number.isInteger(id) || id <= 0
      )
    ) {
      erros.categorias_secundarias_ids = 'Uma ou mais categorias são inválidas.';
    }

    // Logotipo
    if (dados.logotipo && !dados.logotipo.type.startsWith('image/')) {
      erros.logotipo = 'O logotipo deve ser um arquivo de imagem.';
    }

    return erros;
  }

  static validarAtualizacao(
    dados: Omit<ProjetoCadastro, 'usuario_id'>
  ): ErrosProjeto {

    const erros: ErrosProjeto = {};

    const titulo = dados.titulo?.trim() ?? '';

    if (!titulo) {
      erros.titulo = 'O título é obrigatório.';
    } else if (titulo.length < 2) {
      erros.titulo = 'O título deve possuir pelo menos dois caracteres.';
    } else if (titulo.length > 255) {
      erros.titulo = 'O título não pode ultrapassar 255 caracteres.';
    }

    const descricao = dados.descricao?.trim() ?? '';

    if (!descricao) {
      erros.descricao = 'A descrição é obrigatória.';
    } else if (descricao.length > 500) {
      erros.descricao = 'A descrição não pode ultrapassar 500 caracteres.';
    }

    const resumo = dados.resumo?.trim() ?? '';

    if (!resumo) {
      erros.resumo = 'O resumo é obrigatório.';
    } else if (resumo.length > 2000) {
      erros.resumo = 'O resumo não pode ultrapassar 2000 caracteres.';
    }

    if (
      !Number.isInteger(dados.categoria_principal_id) ||
      dados.categoria_principal_id <= 0
    ) {
      erros.categoria_principal_id = 'Selecione uma categoria principal.';
    }

    if (
      dados.categorias_secundarias_ids?.some(
        id => !Number.isInteger(id) || id <= 0
      )
    ) {
      erros.categorias_secundarias_ids =
        'Uma ou mais categorias são inválidas.';
    }

    if (dados.logotipo && !dados.logotipo.type.startsWith('image/')) {
      erros.logotipo = 'O logotipo deve ser um arquivo de imagem.';
    }

    return erros;
  }

}