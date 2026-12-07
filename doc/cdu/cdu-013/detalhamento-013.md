# CDU013. Ler documentação

- **Ator principal**: Usuário cadastrado
- **Resumo**: O usuário lê a documentação do projeto
- **Pré-condição**: O usuário deve estar na página do projeto
- **Pós-condição**: O sistema apresenta o documento ao usuário 

## Fluxo Principal - Ler documentação de um projeto
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1 - O usuário solicita a leitura do documento do projeto | |  
| | 2 - O sistema recupero o documento do respectivo projeto |
| | 3 - O sistema apresenta o documento do projeto |

## Fluxo Alternativo I – Usuário não logado
| Ações do ator | Ações do sistema |
|:---:|:---|
| | 2.1 – O sistema identifica o usuário não autenticado. |
| | 2.1.1 – O sistema informa que é necessário estar logado para ler a documentação e direciona o usuário para a tela de login. |


## Fluxo Alternativo II – Projeto sem documento
| Ações do ator | Ações do sistema |
|:---:|:---|
| | 2.1 – O sistema não encontra o documento. |
| | 2.1.1 – O sistema informa que o projeto não possui um documento. |
