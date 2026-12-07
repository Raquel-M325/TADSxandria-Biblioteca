interface CadastrarProjetoModel {
    id: number;
    data_criacao: String;
    avalicao: number;
    descricao: String;
    resumo: String;
    logotipo: File;
}

export type CadastrarProjetoSubmit = Omit<CadastrarProjetoModel, "id">