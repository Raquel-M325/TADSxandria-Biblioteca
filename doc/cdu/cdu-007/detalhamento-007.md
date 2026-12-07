# CDU007. Avaliar Projeto

- **Ator principal**: Usuário cadastrado
- **Resumo**: O usuário faz uma avaliação do projeto
- **Pré-condição**: O usuário deve estar na página do projeto
- **Pós-condição**: O sistema deve registrar a avaliação e atualizar a nota do projeto.

## Fluxo Principal - Avaliar um projeto
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1 - O usuário cadastrado seleciona a nota para o projeto | |  
| | 2 - O sistema adiciona a nota para o respectivo projeto e atualiza sua nota geral |

## Fluxo Alternativo I – Usuário não logado
| Ações do ator | Ações do sistema |
|:---:|:---|
| | 2.2 – O sistema identifica o usuário não autenticado. |
| | 2.2.1 – O sistema informa que é necessário estar logado para avaliar e direciona o usuário para a tela de login. |
