export type FaseProjeto =
  | 'web'
  | 'distribuido'
  | 'corporativo';

export type StatusEtapa =
  | 'andamento'
  | 'finalizado'
  | 'abandonado';

export interface EtapaProjetoCadastro {
  orientador: number;
  fase: FaseProjeto;
  status: StatusEtapa;
  descricao_complementar?: string;
  tecnologias?: number[];
  plataformas: number[];
  data_publicacao: string;
  data_finalizacao?: string | null;
  repositorio?: string;
}

export interface EtapaProjetoResposta {
  id: number;
  projeto: number;
  projeto_titulo: string;
  orientador: number;
  orientador_nome: string;
  fase: FaseProjeto;
  status: StatusEtapa;
  descricao_complementar: string | null;
  tecnologias: number[];
  tecnologias_nomes: string[];
  plataformas: number[];
  plataformas_nomes: string[];
  midias_urls: string[];
  documentos_urls: string[];
  data_publicacao: string;
  data_finalizacao: string | null;
  repositorio: string | null;
}

export type EtapaProjetoAtualizacao = Partial<
  Omit<EtapaProjetoCadastro, 'data_publicacao'>
>;