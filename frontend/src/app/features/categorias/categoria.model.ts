

export interface Categoria {
  id: number;
  nome: string;
}


export type CategoriaSubmit = Omit<Categoria, "id">
