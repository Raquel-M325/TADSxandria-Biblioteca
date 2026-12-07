# CDU024. Alterar email 

- **Ator principal**: Comum, Orientado e Orientador
- **Resumo**: O usuário pode acessar a página de configurações de conta e alterar seu e-mail atual.
- **Pré-condição**: Estar cadastrado no sistema e acessar a página de configuração de conta.
- **Pós-Condição**: O sistema exibe a página de configuração de conta com os campos requeridos. 

[Interface no Figma](https://www.figma.com/proto/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=852-9423&t=iN68PxhlVCGohJI1-1)


## Fluxo Principal
| Ações do ator | Ações do sistema |
| ----------------- | ----------------- | 
| 1 - O usuário acessa a página de configuração de conta. |  |  
| | 2 - O sistema renderiza a página e mostra a tela com os campos para alterar. | 


## Fluxo Alternativo I - Alteração com sucesso
| Ações do ator | Ações do sistema |
| ----------------- |----------------- | 
| 1.1 - O usuário preenche os campos corretamente e envia. | |  
| | 2.1 - O sistema valida o novo email e envia mensagem (popup) de sucesso. |

## Fluxo Alternativo II - Alteração sem sucesso.
| Ações do ator | Ações do sistema |
| ----------------- |----------------- | 
| 1.1 - O usuário preenche os campos de forma inconsistente e envia. | |  
| | 2.1 - O sistema não valida o novo email e envia mensagem (popup) de erro. |

## Diagrama de Sequência 

![Diagrama de Sequência]


## Diagrama de Classes de Projeto

![Diagrama de Classes]