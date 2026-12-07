export interface Projeto {
  id: number;
  titulo: string;
  descricao: string;
  resumo: string;
  avaliacao_geral: number | null;
  data_criacao: string;
  logotipo: string | null;
  usuario_nome: string;
  categoria_principal_nome: string;
  categorias_secundarias_nomes: string[];
  etapas_associadas?: number;
}

export interface ProjetoAtualizarPayload {
  titulo: string;
  descricao: string;
  resumo: string;
}

export interface ProjetoFiltros {
  termos?: string;
  categorias?: number[];
  sort?: 'recentes' | 'antigos' | 'avaliacao';
}
