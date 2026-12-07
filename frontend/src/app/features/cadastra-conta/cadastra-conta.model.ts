export interface CadastraContaModel {
  id: number;
  nome: string;
  email: string;
  senha: string;
  pendente_aprovacao_orientador: boolean;
}


export type CadastraContaSubmit = Omit<CadastraContaModel, "id">
