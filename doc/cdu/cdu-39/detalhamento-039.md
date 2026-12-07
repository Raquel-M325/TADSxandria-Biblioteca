# CDU039. Visualizar histórico do projeto

* **Ator principal**: Todos (Visitante, Comum, Orientando, Orientador e Administrador)
* **Resumo**: Permite ao ator consultar a linha do tempo e a listagem cronológica de todas as etapas registradas de um projeto específico, visualizando suas respectivas datas de publicação e status de progresso.
* **Pré-condição**: O ator deve estar na página de visualização de um projeto.
* **Pós-condição**: O sistema apresenta a listagem completa das fases registradas para o projeto.

## Fluxo Principal

| Ações do ator | Ações do sistema |
| --- | --- |
| 1 - Na página de visualização do projeto, o ator aciona a opção "Visualizar histórico". |  |
|  | 2 - O sistema busca os registros de todas as fases vinculadas ao projeto. |
|  | 3 - O sistema ordena as fases retornadas destacando a etapa principal conforme a prioridade: status *Em andamento* e data de publicação. |
|  | 4 - O sistema exibe a listagem do histórico contendo, para cada fase, o nome da etapa, a data de publicação e o status de progresso. |

## Fluxo de Exceção I - Falha de comunicação ao carregar o histórico

| Ações do ator | Ações do sistema |
| --- | --- |
|  | 2.2 - Ocorre uma falha na requisição ou o tempo limite de resposta é excedido. |
|  | 3.2 - O sistema exibe um alerta de indisponibilidade temporária e disponibiliza um botão para tentar carregar a listagem novamente. |
