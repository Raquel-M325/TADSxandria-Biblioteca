export type TipoParticipacao =
  | 'orientando'
  | 'coorientador';

export interface ParticipacaoCadastro {
  usuario: number;
  ativo: boolean;
  tipo: TipoParticipacao;
}

export interface ParticipacaoResposta {
  id: number;
  ativo: boolean;
  tipo: TipoParticipacao;
  etapa_projeto: number;
  usuario: number;
  usuario_nome: string;
  usuario_email: string;
}