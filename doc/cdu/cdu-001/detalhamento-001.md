# CDU001 - Cadastro de Usuários

- **Ator principal:** Visitante
- **Resumo:** Permite ao visitante criar uma conta para acessar o sistema.
- **Pré-condição:** Não possuir conta no sistema e estar na página de criação de conta.
- **Pós-condição:** Visitante é redirecionado para a página de login.

## Fluxo Principal

| Ações do ator | Ações do sistema |
|:---:|:---:|
| 1 - O visitante preenche os campos de nome, utilizador, e-mail, CPF e senha. | |
| | 2 - O sistema valida as informações e cria a conta do usuário. |
| | 3 - O sistema redireciona o visitante para a página de login. |

## Fluxo de Alternativo I - Dados Inválidos

| Ações do ator | Ações do sistema |
|:---:|:---:|
| 1.1 - O visitante preenche os campos de nome, utilizador, e-mail, CPF e senha. | |
| | 1.2 - O sistema identifica erros nos dados e exibe uma mensagem de erro, permitindo que o visitante corrija as informações. |
| 1.3 - O visitante corrige os dados informados. | |
| | 1.4 - O sistema valida novamente as informações. |

