# CDU019. Listar projetos mais bem avaliados

- **Ator principal**: Todos (Visitante, Comum e Orientador)
- **Resumo**: O usuário pode visualizar os projetos mais bem avaliados cadastrados no sistema, acessando a página principal ou a de pesquisa usando filtros auxiliares.
- **Pré-condição**: Acessar o sistema.
- **Pós-Condição**: O sistema exibe os projetos mais bem avaliados pelos usuários.

[Interface no Figma](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1714-3584&t=KeTD4SK1mLP6S59i-1)


## Fluxo Principal
| Ações do ator | Ações do sistema |
| ----------------- | ----------------- | 
| 1 - O usuário acessa o sistema chegando na página principal. |  |  
| | 2 - O sistema automáticamente lista logo de cara os projetos mais bem avaliados pelos usuários cadastrados do sistema. | 
<!-- | | 3 - O sistema . | -->

## Fluxo Alternativo I - Pesquisa com filtro de ordenação.
| Ações do ator | Ações do sistema |
| ----------------- |----------------- | 
| 1.1 - O usuário acessa a página dedicada a fazer a pesquisa de projetos no sistema. | |  
| | 2.1 - O sistema por padrão lista os projetos recém-cadastrados (os mais novos) caso o usuário não tenha dado instruções para uma pesquisa. |
| 3.1 - O usuário seleciona a opção "Publicação - Mais Bem Avaliados"  | |
| | 4.1 - O sistema lista os projetos mais bem avaliados pelos usuários cadastrados do sistema. |
<!-- 
## Fluxo de Exceção I - Projetos não encontrados
| Ações do ator | Ações do sistema |
| ----------------- | ----------------- | 
| | 2.2 - O sistema processa os filtros e termos, mas não encontra projetos correspondentes. |
| | 3.2 - O sistema exibe a página de pesquisa sem listagem de projetos e instruções para novas pesquisas. |  


## Diagrama de Sequência 

![Diagrama de Sequência](sequenciaPesquisarProjetos.png)


## Diagrama de Classes de Projeto

![Diagrama de Classes](DiagramaClasseCDU06.png)
-->
