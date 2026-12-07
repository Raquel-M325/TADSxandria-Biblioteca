# CDU027. Enviar mensagem de contato

- **Ator principal**: TODOS
- **Resumo**: O usuário pode acessar a página de Contato e enviar mensagens, dúvidas ou sugestões preenchendo um formulário.
- **Pré-condição**: Acessar o sistema e a página de contato.
- **Pós-Condição**: O sistema exibe a página de contato com um formulário de contato com campos para escrever. 

[Interface no Figma](https://www.figma.com/proto/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1960-3796&t=iN68PxhlVCGohJI1-1)


## Fluxo Principal
| Ações do ator | Ações do sistema |
| ----------------- | ----------------- | 
| 1 - O usuário acessa a página de contato. |  |  
| | 2 - O sistema renderiza a página e mostra a tela com campos para enviar mensagens. | 


## Fluxo Alternativo I - Envio com sucesso
| Ações do ator | Ações do sistema |
| ----------------- |----------------- | 
| 1.1 - O usuário preenche os campos do formulário (Nome, E-mail, Mensagem) e envia. | |  
| | 2.1 - O sistema valida os dados, envia a mensagem para a equipe e exibe uma mensagem de sucesso. |

## Fluxo Alternativo II - Erro de validação/preenchimento
| Ações do ator | Ações do sistema |
| ----------------- |----------------- | 
| 1.1 - O usuário preenche o formulário incorretamente ou deixa campos obrigatórios vazios. | |  
| | 2.1 - O sistema valida os campos, impede o envio e exibe alertas visuais apontando os erros de validação/preenchimento. |


## Diagrama de Sequência 

![Diagrama de Sequência]


## Diagrama de Classes de Projeto

![Diagrama de Classes]