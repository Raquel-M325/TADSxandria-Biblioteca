# CDU038. Validar orientador

- **Ator principal**: Administrador
- **Atores secundários**: Nenhum	 
- **Resumo**: Este caso descreve os passos para que o usuário valide pedidos de cadastrado de orientadores no sistema.
- **Pré-condição**: Acessar o painel administrativo. 
- **Pós-Condição**: O sistema valida o cadastrado de um orientador.

[Interface no Figma](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1912-5444&t=KeTD4SK1mLP6S59i-1)

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1 - O usuário clica no navbar vertical no botão validar orientador | |  
| | 2 - O sistema redireciona o usuário para o paínel de validar orientadores |
| 3 - O usuário analisa o pedido de um usuário que quer ser orientador | |
| 4 - O usuário confirma o pedido do usuário ao clicar no botão de confirmação | |
| | 5 - O sistema troca o perfil do usuário que fez o pedido de comum para orientador e troca a flag pendente_aprovacao_orientador para false dele |

## Fluxo de Exceção I - Pedido recusado

| Ações do ator | Ações do sistema |
|:---:|:---:|
| 4.1 - O usuário nega o pedido do usuário ao clicar no botão de recusar | |
| | 5.1 - O sistema não troca o perfil do usuário que fez o pedido de comum para orientador e troca a flag pendente_aprovacao_orientador para false  |





## Diagrama de Interação (Sequência ou Comunicação)

![CDU38](placeholder.png)

## Diagrama de Classes de Projeto

![Diagrama de classe](placeholder.png)

