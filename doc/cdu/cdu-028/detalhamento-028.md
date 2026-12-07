# CDU025. Alterar orientação

- **Ator principal**: Orientador
- **Resumo**: O usuário pode transferir seu papel de orientador em um projeto para outro orientador.
- **Pré-condição**: Acessar a página de transferir orientação de projeto.
- **Pós-Condição**: O sistema exibe a página de alteração de orientador de projeto com as opções. 

[Interface no Figma](https://www.figma.com/proto/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=2030-5805&t=iN68PxhlVCGohJI1-1)


## Fluxo Principal
| Ações do ator | Ações do sistema |
| ----------------- | ----------------- | 
| 1 - O usuário acessa a página de transferir orientação de projeto. |  |  
| | 2 - O sistema renderiza a página e mostra a tela com nome, foto e matrícula do orientador e opção de selecionar | 


## Fluxo Alternativo I - Confirmar transferência
| Ações do ator | Ações do sistema |
| ----------------- |----------------- | 
| 1.1 - O usuário seleciona o orientador e confirma transferência | |  
| | 2.1 - O sistema valida e cria uma nova etapa de projeto com o novo orientador. |
| | 3.1 - O sistema envia uma mensagem de sucesso(popup) |


## Diagrama de Sequência 

![Diagrama de Sequência]
a

## Diagrama de Classes de Projeto

![Diagrama de Classes]