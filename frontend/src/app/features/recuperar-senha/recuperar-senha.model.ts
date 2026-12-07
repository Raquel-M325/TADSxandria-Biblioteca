export interface RecuperarSenhaModel {
  email: string;
  novaSenha: string;
  confirmarNovaSenha: string;
}

export interface RecuperarSenhaResponseModel {
  message: string;
}

export type RecuperarSenhaSubmit = RecuperarSenhaModel;