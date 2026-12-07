export interface CategoriaAdmin {
  id: number;
  nome: string;
}

export type CategoriaAdminSubmit = Omit<CategoriaAdmin, 'id'>;
