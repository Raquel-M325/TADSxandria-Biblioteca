export type PerfilUsuario =
  | 'comum'
  | 'orientador'
  | 'administrador';

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  matricula: string | null;
  login: string;
  perfil: PerfilUsuario;
}