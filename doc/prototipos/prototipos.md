# Protótipos de Interface com o Usuário

## Histórico de Revisões

| Data | Versão | Descrição | Autores |
| :--: | :----: | :-------: | :-----: |
| 05/04/2026 | 1.0.0 | Versão inicial | Arthur da Silva Mariz, Erick Job e Beatriz Borba |
| 13/04/2026 | 1.1.0 | Versão com atualizações na tela de detalhamento dos projetos | Arthur da Silva Mariz, Erick Job e Beatriz Borba |
| 14/04/2026 | 1.1.1 | Versão com melhoria visual em botões da tela de detalhamento dos projetos | Arthur da Silva Mariz, Erick Job e Beatriz Borba |
| 13/05/2026 | 1.2.0 | Versão com revisão dos protótipos (duplicidade) e mapa do site e melhorias de interface | Arthur da Silva Mariz, Erick Job e Beatriz Borba |
| 15/04/2026 | 1.2.0 | Versão com criação da tela favorito | Arthur da Silva Mariz, Erick Job e Beatriz Borba |
| 18/04/2026 | 1.3.0 | Versão com criação da tela de "Meu perfil" do usuário comum, orientado e orientador (professor), ajustes nas telas de favorito, detalhamento dos projetos e Painel de usuário | Arthur da Silva Mariz, Erick Job e Beatriz Borba |
| 21/04/2026 | 1.4.0 | Versão com criação da tela de "Configuações" | Arthur da Silva Mariz, Erick Job e Beatriz Borba |
| 08/11/2026 | 1.5.0 | Versão com atualizações de tela de login, cadastro, sucesso senha, sucesso cadastro e meu perfil

## 1. Mapa do Site

> Obs.: propõem-se a utilização de alguma ferramenta que possibilite a representação textual do diagrama. como o seguinte exemplo:

```mermaid
flowchart TD
    A[Tela Inicial] --- B[Login]
    A --- C[Favoritos]
    A --- D[Ajuda]
    A --- E[Contato]
    A --- F[Recentes]
    A --- G[Pesquisa]
    A --- H[Projeto]
    A --- I[Painel de Usuário]
    A --- J[Cadastro]
    B --- J
    B --- K[Recuperação]
    J --- B
    D --- C
    D --- B
    D --- E
    D --- G
    D --- I
    D --- J
    I --- C
    I --- H
    I --- G
    I --- F
    I --- E
    I --- L[Meu Perfil]
    I --- M[Gerenciar Projetos]
    I --- N[Submeter Projeto]
    I --- O[Configurações de conta]
    H --- C
    H --- E
    H --- J
    H --- F
    H --- G
    H --- B
    G --- B
    G --- C
    G --- E
    G --- J
    I --- K[Perfil]
    I --- O[Gerenciar Projetos]
    I --- P[Submissões]
    I --- Q[Configurações]
    M --- R[Alterar Orientação]
```

### A. Tela 1: Início

![tela inicial](imgs/1.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1683-3584&t=HROXJZsO5khKitG4-1)

### B. Tela 2: Pesquisa

![tela de pesquisa](imgs/2.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1714-3584&t=HROXJZsO5khKitG4-1)

### C. Tela 3: Visualizar projeto

![Tela de visualização de projeto - Acesso de usuário comum, orientado e orientador](imgs/3.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1736-3609&t=HROXJZsO5khKitG4-1)

### D. Tela 4: Painel de Usuário

![Painel de usuário](tela_04/PAINEL_USUÁRIO_PADRÃO.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=843-5024&t=mnPOCIIczr6tkmv9-1)

### E. Tela 5: Ajuda

![Tela de ajuda para os usuários](tela_05/AJUDA.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=352-673&t=I7pIzEFzUFCgMUtT-1)

### F. Tela 6: Contato

![Tela de contato](tela_06/CONTATO.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=369-1283&t=I7pIzEFzUFCgMUtT-1)

### G. Tela 7: Login de usuário

![Tela de login](tela_07/login.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=249-423&t=I7pIzEFzUFCgMUtT-1)

### H. Tela 8: Cadastro de usuário

![Tela de cadastro de usuário](tela_08/cadastro.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=256-664&t=I7pIzEFzUFCgMUtT-1)

### I. Tela 9: Recuperação de senha

![Tela de recuperação de senha](tela_09/recuperar.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=260-666&t=I7pIzEFzUFCgMUtT-1)

### J. Tela 10: Recuperação de senha com sucesso

![Tela de recuperação de senha com sucesso](tela_10/senhasucesso.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=480-1232&t=I7pIzEFzUFCgMUtT-1)

### K. Tela 11: Cadastro com sucesso

![Tela de cadastro com sucesso](tela_11/cadastrarsucesso.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=480-1367&t=I7pIzEFzUFCgMUtT-1)

### L. Tela 12.1: Editar projeto - Parte 1

![Tela de edição de projeto](imgs/12-1.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=892-8034&t=mnPOCIIczr6tkmv9-1)

##    Tela 12.2: Editar projeto - Parte 2

![Tela de edição de projeto parte 2](imgs/12-2.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=892-8196&t=8IC0Fvo0PS1fm0Rl-1)

### M. Tela 13: Submeter projeto

![Tela de Submissão de Projeto](imgs/13.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=852-9173&t=mnPOCIIczr6tkmv9-1)

### N. Tela 14: Gerenciar projeto

![Tela de Gerencia de Projeto](tela_14/GERENCIAR-PROJETOS-USUÁRIO-PROFESSOR.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1981-3635&t=G6LBz2JiO5oGqOKA-1)

### O. Tela 15: Favoritos

![Tela de Favoritos](tela_15/Tela-de-favorito-professor.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1985-3735&t=G6LBz2JiO5oGqOKA-1)

### P. Tela 16: Alterar Orientação - Parte 1

![Tela de alterar orientação](tela_16/GERENCIAR-PROJETOS-USUÁRIO-PROFESSOR.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=852-8889&t=93eAVH75kmEDMUeM-1)

### P. Tela 16: Alterar Orientação - Parte 2

![Tela de alterar orientação](imgs/16-2.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1571-3474&t=AaUREG1WzUa389UX-1)

### Q. Tela 17: Painel do administrador

![Tela do painel do administrador](imgs/17.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1874-3741&t=HROXJZsO5khKitG4-1)

### R. Tela 18: Painel do administrador - Gerenciar usuários

![Tela do painel do administrador - gerenciar usuários](imgs/18.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1907-4161&t=HROXJZsO5khKitG4-1)

### S. Tela 19: Painel do administrador - Gerenciar categorias

![Tela do painel do administrador - gerenciar categorias](imgs/19.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1911-4904&t=HROXJZsO5khKitG4-1)

### T. Tela 20: Painel do administrador - Gerenciar projetos

![Tela do painel do administrador - gerenciar projetos](imgs/20.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1909-4624&t=HROXJZsO5khKitG4-1)

### U. Tela 21: Painel do administrador - Gerenciar tecnologias

![Tela do painel do administrador - gerenciar tecnologias](imgs/21.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=1911-5167&t=HROXJZsO5khKitG4-1)

### V. Tela 22: Visualizar projeto - Alterar etapa

![Tela de visualização de projeto - Alterar etapa](imgs/22.png)

[LINK para o Figma correspodente](https://www.figma.com/design/3UFS72aU3maaqUMUDDRMsi/IHC---TADSxandria?node-id=2034-3676&t=HROXJZsO5khKitG4-1)




