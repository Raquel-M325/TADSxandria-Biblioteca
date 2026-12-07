# CDU020. Visualizar Projeto 

- **Ator principal**: Todos (Visitante, Comum e Orientador)
- **Atores secundários**: Nenhum	 
- **Resumo**: Este caso descreve os passos para que o usuário acesse a visualização de um projeto no sistema.
- **Pré-condição**: O projeto existir no banco de dados. 
- **Pós-Condição**: O sistema apresenta a interface gráfica dos dados do projeto.

[Interface no Figma](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1736-3609&t=KeTD4SK1mLP6S59i-1)

## Fluxo Principal
| Ações do ator | Ações do sistema |
| :-----------------: | :-----------------: | 
| 1 - O usuário clica em um projeto via busca, recomendações (similares ou mais avaliados) ou perfil. | |  
| | 2 - O sistema recebe a requisição do usuário para página do projeto. |
| | 3 - O sistema valida que o projeto existe no banco de dados do sistema e está publico. | 
| | 4 - O sistema redireciona o usuário para página do projeto mostrando os dados da etapa mais recente do projeto.| 


## Diagrama de Interação (Sequência ou Comunicação)

![CDU20](placeholder.png)

## Diagrama de Classes de Projeto

![Diagrama de classe](placeholder.png)

