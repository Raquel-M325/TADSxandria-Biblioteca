export interface LoginModel {
  email: string;
  senha: string;
}

export interface LoginResponseModel {
  token: string;
  usuario: {
    id: number;
    nome: string;
    email: string;
    perfil: string;
  };

}