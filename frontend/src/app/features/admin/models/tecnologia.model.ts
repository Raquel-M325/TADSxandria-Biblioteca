export interface Tecnologia {
  id: number;
  nome: string;
  icone: string | null;
  etapas_associadas?: number;
}

export interface TecnologiaSubmit {
  nome: string;
  icone?: File | null;
}
