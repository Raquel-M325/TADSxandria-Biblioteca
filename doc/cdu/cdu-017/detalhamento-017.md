# CDU017. Acessar perfil de outro usuário

- **Ator principal**: Todos (Visitante, Comum e Orientador)
- **Resumo**: O usuário pode pesquisar por projetos públicos cadastrados no sistema, utlizando a barra de pequisa e filtros auxiliares.
- **Pré-condição**: Acessar o sistema.
- **Pós-Condição**: O sistema exibe a página do perfil de outro usuário.

[Interface no Figma](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1714-3584&t=KeTD4SK1mLP6S59i-1)


## Fluxo Principal
| Ações do ator | Ações do sistema |
| ----------------- | ----------------- | 
| 1 - O usuário acessa a página de um projeto cadastrado no sistema. |  |  
| | 2 - O sistema processa e abre a página do projeto selecionado. | 
| 3 - O usuário seleciona um dos usuários na seção "Colaboradores" ou "Orientadores" do projeto. | |
| | 4 - O sistema processa e exibe a página do respectivo usuário selecionado. |


## Fluxo Alternativo I - Usuários da seção de comentários
| Ações do ator | Ações do sistema |
| ----------------- |----------------- | 
| 3.1 - O usuário navega na página até a seção de comentários do projeto. | |  
| 4.1 - O usuário seleciona um dos usuários que comentou naquele respectivo projeto. |
| | 5.1 - O sistema processa e exibe a página do respectivo usuário selecionado. |
<!--
## Fluxo de Exceção I - 
| Ações do ator | Ações do sistema |
| ----------------- | ----------------- | 
| | 2.2 - O sistema processa . |
| | 3.2 - O sistema exibe . |  



## Diagrama de Sequência 

![Diagrama de Sequência](sequenciaPesquisarProjetos.png)


## Diagrama de Classes de Projeto

![Diagrama de Classes](DiagramaClasseCDU06.png)
-->   