# CDU004. Editar projeto

- **Atores principais**: Orientando, Orientador
- **Resumo**: Esse caso de uso descreve os passos para editar as informações do projeto
- **Pré-condição**: Orientando precisa estar inserido em um projeto
- **Pós-Condição**: Redirecionado para a tela de projetos pertencentes

## Fluxo Principal - Orientador editando o projeto
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1 - O orientador realiza alterações nos campos, título, descrição, plataforma, data de criação, orientador, colaboradores, logotipo e resumo | |
| | 2 - O sistema valida os dados |
| | 3- O sistema redireciona para a segunda tela de edição|
| 4 - O orientador realiza alterações nos campos tecnologias, repositório, status, fase, documentos, mídias, orientador da etapa, descrição complementar e data de finalização| |
| | 5 - O sistema valida os dados |
| | 6 - O sistema salva os dados |
| | 7 - O sistema redireciona o usuário para a tela de projetos pertencentes |

## Fluxo Alternativo I - Dados inválidos
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| | 2.1 - O sistema verifica os dados inválidos |
| | 3.1 - O sistema envia uma mensagem de erro nos campos |
| 4.1 - O orientando corrige os campos inválidos | |
| | 5.1 - O sistema valida os dados |
| | 6.1 - O sistema permite o avanço para a segunda tela de edição|

## Fluxo Alternativo II - Cancelar alterações
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1.2 - O orientando solicita o cancelamento da edição | |
| | 2.2 - O sistema descarta as alterações não salvas nos campos |
| | 3.2 - O sistema redireciona para tela de projetos projetos pertencentes |
