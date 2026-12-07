
# CDU040. Alterar visualização de fases

* **Ator principal**: Todos (Visitante, Comum, Orientando, Orientador e Administrador)
* **Resumo**: Permite ao ator alternar qual fase (etapa) de um projeto está sendo exibida na página de visualização, atualizando todo o conteúdo da tela para refletir o estado daquele momento específico do desenvolvimento.
* **Pré-condição**: O ator deve estar na listagem de histórico do projeto .
* **Pós-condição**: A página de visualização do projeto é atualizada para apresentar os dados, como  status de progresso,  orientador, tecnologias e documentação, pertencentes à fase selecionada.

## Fluxo Principal

| Ações do ator | Ações do sistema |
| --- | --- |
| 1 - A partir do histórico do projeto, o ator seleciona uma fase específica para visualização. |  |
|  | 2 - O sistema busca o conteúdo completo vinculado ao identificador da fase escolhida. |
|  | 3 - O sistema carrega e renderiza a página de visualização do projeto com o status de progresso, a lista de tecnologias, a equipe de orientandos, o orientador responsável e a documentação correspondente à fase selecionada. |
|  | 4 - O sistema destaca visualmente qual fase está ativa na tela para garantir clareza na leitura. |

## Fluxo de Exceção I - Falha na requisição dos dados da fase

| Ações do ator | Ações do sistema |
| --- | --- |
|  | 2.3 - O sistema retorna erro de servidor ou excede o tempo de resposta aceitável. |
|  | 3.3 - O sistema mantém a visualização da fase atual intacta e exibe uma notificação de erro informando a falha ao carregar a etapa selecionada, oferecendo a opção de tentar novamente. |
