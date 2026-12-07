export type TipoAcaoLog = 'criacao' | 'atualizacao' | 'remocao';

export interface LogAtividadeApi {
  id: number;
  acao: TipoAcaoLog;
  acao_label: string;
  titulo_acao: string;
  entidade: string;
  objeto_id: number;
  usuario: string | null;
  detalhes: string;
  dados_anteriores: Record<string, unknown> | null;
  dados_novos: Record<string, unknown> | null;
  criado_em: string;
}

export interface AtividadeRecente {
  id: number;
  acao: string;
  tipoAcao: TipoAcaoLog;
  tipoAcaoLabel: string;
  entidade: string;
  usuario: string;
  detalhes: string;
  criadoEm: string;
  dataHoraFormatada: string;
  timestamp: number;
}

export interface DashboardKpi {
  titulo: string;
  valor: number;
  icone: 'usuarios' | 'projetos' | 'categorias' | 'tecnologias';
}

export interface GraficoFatia {
  rotulo: string;
  valor: number;
  percentual: number;
  corGrafico: string;
  corLegenda: string;
  dashArray: string;
  dashOffset: number;
}

export interface DashboardResumo {
  totalProjetos: number;
  totalEtapas: number;
  kpis: DashboardKpi[];
  projetosPorCategoria: GraficoFatia[];
  etapasPorStatus: GraficoFatia[];
  atividadesRecentes: AtividadeRecente[];
}
