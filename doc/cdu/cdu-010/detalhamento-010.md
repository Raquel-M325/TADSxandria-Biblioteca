# CDU010 - Recuperar senha

- **Ator principal:** Visitante
- **Resumo:** Permite ao visitante criar uma nova senha na sua conta cadastrada.
- **Pré-condição:** Possuir conta no sistema.
- **Pós-condição:** Visitante é redirecionado para a página de login com a nova senha.

## Fluxo Principal

| Ações do ator | Ações do sistema |
|:---:|:---:|
| 1 – O visitante acessa a opção de recuperar senha e preenche os campos com seu e-mail e a nova senha desejada. | |
| | 2 – O sistema verifica se o e-mail informado está cadastrado na base de dados e valida se a nova senha atende aos critérios estabelecidos. |
| | 3 – O sistema substitui a senha antiga pela nova e exibe uma mensagem de sucesso. |
| 4 – O visitante recebe a mensagem de sucesso e retorna à página de login para acessar o sistema com a nova senha. | |

## Fluxo Alternativo I – Senha Inválida

| Ações do ator | Ações do sistema |
|:---:|:---:|
| 1.1 – O visitante informa uma nova senha. | |
| | 1.2 – O sistema identifica que a senha não atende aos critérios estabelecidos (mínimo de 8 caracteres, contendo números e símbolos) e exibe uma mensagem de erro, permitindo que o visitante corrija a informação. |
| 1.3 – O visitante corrige a senha informada. | |
| | 1.4 – O sistema valida novamente a senha. |
| | 1.5 – Caso a senha atenda aos critérios, o sistema retorna ao passo 3 do Fluxo Principal. |

## Fluxo Alternativo II – E-mail Não Cadastrado

| Ações do ator | Ações do sistema |
|:---:|:---:|
| 2.1 – O visitante informa um e-mail que não está cadastrado no sistema. | |
| | 2.2 – O sistema identifica que o e-mail não está cadastrado, exibe uma mensagem de erro e sugere que o visitante realize o cadastro de uma nova conta. |
| 2.3 – O visitante pode optar por acessar a opção de cadastro de uma nova conta. | |