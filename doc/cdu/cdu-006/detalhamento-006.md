# CDU006. Comentar projeto

- **Ator principal**: Usuário comum
- **Resumo**: O usuário faz uma avaliação do projeto
- **Pré-condição**: O usuário deve estar na página do projeto
- **Pós-condição**: O sistema deve publicar o comentário cradastrado.

## Fluxo Principal - Adicionar um comentário
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1 - O usuário cadastrado escreve um comentário para o projeto | |
| | 2 - O sistema envia o comentário para o respectivo projeto |

## Fluxo alternativo I - Comentário vazio
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1.1 - O usuário solicita o envio do comentário | |
| | 2.1 - O sistema identifica o campo vazio e envia uma mensagem solicitando seu preenchimento |

## Fluxo Alternativo II – Usuário não logado
| Ações do ator | Ações do sistema |
|:---:|:---|
| | 2.2 – O sistema identifica o usuário não autenticado. |
| | 2.2.1 – O sistema informa que é necessário estar logado para comentar e direciona o usuário para a tela de login. |
