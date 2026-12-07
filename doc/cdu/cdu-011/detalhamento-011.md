# CDU011 - Favoritar projeto

- **Ator principal:** Usuário logado
- **Resumo:** Permite ao usuário favoritar e desfavoritar projetos, mantendo-os em sua lista de favoritos.
- **Pré-condição:**
  - Possuir conta e estar logado no sistema.
  - O projeto estar exibido ao usuário.
- **Pós-condição:**
  - Favoritar: o projeto é salvo na lista de favoritos do usuário logado.
  - Desfavoritar: o projeto é removido da lista de favoritos do usuário logado.

## Fluxo Principal

| Ações do ator | Ações do sistema |
|:---|:---|
| 1 – O usuário clica no ícone de coração vazio de um projeto. | |
| | 2 – O sistema salva o projeto na lista de favoritos do usuário. |
| | 3 – O sistema atualiza o ícone de coração vazio para coração preenchido. |
| | 4 – O sistema atualiza as demais páginas que exibem favoritos. |
| 5 – O usuário visualiza o ícone preenchido e continua utilizando o sistema. | |

## Fluxo Alternativo I – Desfavoritar projeto

| Ações do ator | Ações do sistema |
|:---|:---|
| 1 – O usuário clica no ícone de coração preenchido de um projeto já favoritado. | |
| | 2 – O sistema remove o projeto da lista de favoritos do usuário. |
| | 3 – O sistema atualiza o ícone de coração preenchido para coração vazio. |
| | 4 – O sistema atualiza as demais páginas que exibem favoritos. |
| 5 – O usuário visualiza o ícone vazio e continua utilizando o sistema. | |

## Fluxo Alternativo II – Usuário não logado

| Ações do ator | Ações do sistema |
|:---|:---|
| 1 – O usuário não logado clica no ícone de coração. | |
| | 2 – O sistema informa que é necessário estar logado para favoritar e direciona o usuário para a tela de login. |

