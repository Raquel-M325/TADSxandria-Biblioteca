export type FaseEtapa = 'web' | 'distribuido' | 'corporativo';
export type StatusEtapa = 'andamento' | 'finalizado' | 'abandonado';
export type OrdenacaoProjeto = 'recentes' | 'antigos' | 'avaliacao';

export interface EtapaAtual {
  id: number;
  projeto: number;
  projeto_titulo: string;
  orientador: number;
  orientador_nome: string;
  fase: FaseEtapa;
  status: StatusEtapa;
  descricao_complementar: string;
  tecnologias: number[];
  tecnologias_nomes: string[];
  plataformas: number[];
  plataformas_nomes: string[];
  midia_urls: string[];
  documentos_urls: string[];
  data_publicacao: string;
  data_finalizacao: string | null;
  repositorio: string;
}

export interface Projeto {
  id: number;
  titulo: string;
  descricao: string;
  resumo: string;
  avaliacao_geral: number;
  data_criacao: string;
  logotipo: string | null;
  usuario_nome: string;
  categoria_principal_nome: string;
  categorias_secundarias_nomes: string[];
  etapa_atual: EtapaAtual | null;
}

/** Parâmetros aceitos por GET /api/projetos/ (os demais filtros são aplicados no cliente). */
export interface ConsultaProjetos {
  termos: string;
  categorias: string[];
  sort: OrdenacaoProjeto;
}

export interface MembroEquipe {
  id: number;
  nome: string;
  na_etapa_atual: boolean;
}

/** No detalhe a lista de mídias se chama `midias_urls` (na listagem é `midia_urls`). */
export interface EtapaDetalhe extends Omit<EtapaAtual, 'midia_urls'> {
  midias_urls: string[];
}

export interface ProjetoDetalhe extends Omit<Projeto, 'etapa_atual'> {
  equipe_projeto: MembroEquipe[];
  etapa_atual: EtapaDetalhe | null;
}
