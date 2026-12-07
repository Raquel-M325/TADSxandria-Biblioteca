export type PaginaPainel =
  | 'perfil'
  | 'projetos'
  | 'submissoes'
  | 'configuracoes';

export interface ItemPainel {
  id: PaginaPainel;
  label: string;
  icon?: string;
  imagem?: string;
  rota?: string;

}