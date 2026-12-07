# CDU012 - Baixar documentação do projeto

- **Ator principal:** Usuário logado
- **Resumo:** Permite ao usuário baixar a documentação do projeto em PDF.
- **Pré-condição:**
  - Possuir conta e estar logado no sistema.
  - O projeto estar exibido ao usuário.
  - O projeto possuir documentação disponível em PDF.
- **Pós-condição:** O arquivo PDF da documentação do projeto é baixado no dispositivo do usuário.

## Fluxo Principal

| Ações do ator | Ações do sistema |
|:---|:---|
| 1 – O usuário clica no botão PDF para baixar a documentação do projeto. | |
| | 2 – O sistema recebe a solicitação. |
| | 3 – O sistema envia o arquivo PDF da documentação ao usuário. |
| 4 – O usuário visualiza o PDF baixado e continua utilizando o sistema. | |

## Fluxo Alternativo I – Usuário não logado


| Ações do ator | Ações do sistema |
|:---|:---|
| 1 – O usuário não logado clica no botão PDF para baixar. | |
| | 2 – O sistema informa que é necessário estar logado para baixar e direciona o usuário para a tela de login. |

