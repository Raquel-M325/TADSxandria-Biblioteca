
export interface ProjetoCadastro {
  titulo: string;
  descricao: string;
  resumo: string;
  logotipo?: File | null;
  usuario_id: number;
  categoria_principal_id: number;
  categorias_secundarias_ids?: number[];
}

export interface ProjetoResposta {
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
}
