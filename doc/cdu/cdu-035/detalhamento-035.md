# CDU035. Cadastrar Projeto

- **Ator principal**: Orientador
- **Resumo**: Faz com que o orientador possa cadastrar um novo projeto no sistema
- **Pré-condição**: O orientador deve estar na página Painel de Usuário na seção de submissão
- **Pós-Condição**: O projeto deve estar cadastrado e o orientador na seção de gerência de projetos.

[Interface no Figma](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1779-3611&t=Zp0wMgAHZ2UznyBG-1)

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1 - O orientador preenche os campos de título, plataforma, data de criação, descrição, orientador, colaboradores e categoria| |  
| | 2 - O sistema valida as informações |
| | 3 - O sistema cadastra um novo projeto |
| | 4 - O sistema redireciona o orientador para a tela de gerência do projeto criado |

## Fluxo Alternativo I - Informações Incoerentes
| Ações do ator | Ações do sistema |
| :-----------------: |:-----------------: | 
| | 2.1 - O sistema identifica os campos inválidos |
| | 2.1.1 - O sistema envia uma mensagem dizendo quais campos estão inválidos |
| 2.1.2 - O orientador corrige os campos| |
| | 2.1.3 - O sistema valida novamente as informações |

## Fluxo Alternativo II - Cancelamento de Cadastro
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1.2 - O orientador clica no botão de cancelamento de cadastro do cadastro | |  
| | 1.2.1 - O sistema descarta as informações preenchidas nos campos do formulário |
| | 1.2.2 - O sistema redireciona o orientador para o perfil do orientador |
