export type PerfilUsuario = 'comum' | 'orientador' | 'administrador';

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  matricula: string | null;
  login: string | null;
  perfil: PerfilUsuario;
  pendente_aprovacao_orientador?: boolean;
}

export interface UsuarioSubmit {
  nome: string;
  email: string;
  matricula: string | null;
  login: string | null;
  perfil: PerfilUsuario;
  pendente_aprovacao_orientador?: boolean;
}
