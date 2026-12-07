export interface Avaliacao {
  id: number;
  usuario: number;
  usuario_nome: string;
  nota: number;
  comentario: string;
  data_criacao?: string;
}

export type AvaliacaoSubmit = Pick<Avaliacao, 'usuario' | 'nota' | 'comentario'>;
