# Guia do Desenvolvedor - Projeto TADSxandria

## Histórico de Revisões

| Data | Versão | Descrição | Autores |
| :--: | :----: | :-------- | :------ |
| 11/04/2023 | 1.0 | Versão inicial base do guia de desenvolvimento | Fellipe Aleixo |
| 27/09/2026 | 2.0 | Versão do guia para disciplina PDS Distribuído | Ana Barbosa, Arthur Mariz, Arthur Fontenele, Gustavo Dias, Miguel Rodrigues, Raquel Martiniano |

---

## Sumário

1. [Visão Geral e Arquitetura Distribuída](#1-visão-geral-e-arquitetura-distribuída)
2. [Preparação do Ambiente de Desenvolvimento](#2-preparação-do-ambiente-de-desenvolvimento)
   - [2.1 Pré-requisitos](#21-pré-requisitos)
   - [2.2 Configuração de Chaves SSH e Identidade Git](#22-configuração-de-chaves-ssh-e-identidade-git)
   - [2.3 Clonando o Repositório](#23-clonando-o-repositório)
   - [2.4 Configurando o Backend (Django REST Framework)](#24-configurando-o-backend-django-rest-framework)
   - [2.5 Configurando o Frontend (Angular)](#25-configurando-o-frontend-angular)
   - [2.6 Extensões Recomendadas no VS Code](#26-extensões-recomendadas-no-vs-code)
3. [Padrão de Commits (Conventional Commits)](#3-padrão-de-commits-conventional-commits)
   - [3.1 Estrutura da Mensagem](#31-estrutura-da-mensagem)
   - [3.2 Tipos Permitidos](#32-tipos-permitidos)
   - [3.3 Escopos Recomendados para Arquitetura Distribuída](#33-escopos-recomendados-para-arquitetura-distribuída)
   - [3.4 Regras e Exemplos Práticos](#34-regras-e-exemplos-práticos)
4. [Padrões de Nomenclatura de Artefatos](#4-padrões-de-nomenclatura-de-artefatos)
   - [4.1 Branches (Ramos do Git)](#41-branches-ramos-do-git)
   - [4.2 Estrutura de Diretórios e Arquivos](#42-estrutura-de-diretórios-e-arquivos)
   - [4.3 Convenções no Código-Fonte (Python e TypeScript)](#43-convenções-no-código-fonte-python-e-typescript)
   - [4.4 Issues e Pull Requests no GitHub](#44-issues-e-pull-requests-no-github)
5. [Padrões de Codificação](#5-padrões-de-codificação)
   - [5.1 Padrões do Backend (Django REST Framework)](#51-padrões-do-backend-django-rest-framework)
   - [5.2 Padrões do Frontend (Angular SPA)](#52-padrões-do-frontend-angular-spa)
   - [5.3 Comunicação HTTP, JSON e Autenticação JWT](#53-comunicação-http-json-e-autenticação-jwt)
6. [Rotina de Trabalho da Equipe na Iteração](#6-rotina-de-trabalho-da-equipe-na-iteração)
   - [6.1 Modelo de Processo e Comunicação](#61-modelo-de-processo-e-comunicação)
   - [6.2 Fases do Ciclo de Cada Iteração](#62-fases-do-ciclo-de-cada-iteração)
7. [Documentos e Links de Referência](#7-documentos-e-links-de-referência)

---

## 1. Visão Geral e Arquitetura Distribuída

Este documento estabelece as diretrizes técnicas, arquiteturais e processuais para a equipe de desenvolvimento na fase de **PDS Distribuído** do projeto **TADSxandria**.

Nesta fase, o sistema adota uma **Arquitetura Distribuída Cliente-Servidor (API-First)** totalmente desacoplada:

- **Backend (`backend/`):** API RESTful desenvolvida em **Python** utilizando **Django** e **Django REST Framework (DRF)**. É responsável pelo modelo de dados, regras de negócio, persistência e autenticação *stateless* via tokens **JWT**.
- **Frontend (`frontend/`):** Aplicação Single Page Application (SPA) desenvolvida em **Angular** com **TypeScript**, responsável pela interface de usuário, navegação reativa e consumo da API REST.
- **Comunicação:** Padronizada exclusivamente em formato **JSON** trafegado sobre **HTTP/HTTPS**.

> [!WARNING]
> **Aviso Importante sobre o diretório `web/`:**  
> Os arquivos e pastas contidos em `web/` pertencem à etapa anterior do projeto (PDS Web Monolítico) e **devem ser ignorados**. Todo o desenvolvimento do código atual da disciplina de PDS Distribuído ocorre estritamente dentro dos diretórios `backend/` e `frontend/`.

---

## 2. Preparação do Ambiente de Desenvolvimento

### 2.1 Pré-requisitos

Antes de iniciar a configuração local, certifique-se de possuir instalado em sua máquina:
- **Git** (versão 2.30 ou superior)
- **Python** (versão 3.11 ou 3.12+) e **Pip**
- **Node.js** (versão LTS recomendada: 20.x ou superior) e **npm**
- **Angular CLI** (instalável via `npm install -g @angular/cli`)
- **Editor / IDE:** [Visual Studio Code](https://code.visualstudio.com/) (recomendado) ou [PyCharm](https://www.jetbrains.com/pycharm/) / [WebStorm](https://www.jetbrains.com/webstorm/)

---

### 2.2 Configuração de Chaves SSH e Identidade Git

Para realizar commits e push para o repositório remoto sem requisições repetitivas de senha e com segurança:

1. **Verificar chaves existentes:**
   - **No Windows (PowerShell):**
     ```powershell
     Get-ChildItem -Force ~\.ssh
     ```
   - **No Linux / macOS ou Git Bash:**
     ```bash
     ls -al ~/.ssh
     ```

2. **Gerar par de chaves SSH (caso não possua):**
   ```bash
   ssh-keygen -t ed25519 -C "seu-email@exemplo.com"
   ```
   > [!WARNING]
   > Durante a geração da chave, preste atenção aos prompts do terminal:
   > 1. `Enter file in which to save the key (...):` **Apenas aperte ENTER** (não digite nada). Isso garante que a chave seja salva na pasta padrão do sistema (`~/.ssh/id_ed25519`) e que a pasta `.ssh` seja criada automaticamente.
   > 2. `Enter passphrase (empty for no passphrase):` Caso queira proteger sua chave com senha, digite-a. Caso prefira não digitar senha a cada commit/push, **aperte ENTER duas vezes**.

3. **Adicionar chave pública ao GitHub:**
   - Copie o conteúdo da sua chave pública gerada:
     - **No Windows (PowerShell):**
       ```powershell
       Get-Content ~\.ssh\id_ed25519.pub | Set-Clipboard
       ```
     - **No Linux / macOS:**
       ```bash
       cat ~/.ssh/id_ed25519.pub
       ```
   - No GitHub, acesse seu perfil em **Settings > SSH and GPG keys > New SSH key**.
   - Dê um título (ex: `tadsxandria`) e cole a chave no campo **Key**. Clique em **Add SSH key**.

4. **Configurar identidade local do Git:**
   ```bash
   git config --global user.name "Seu nome no github"
   git config --global user.email "seu-email@exemplo.com"
   ```

---

### 2.3 Clonando o Repositório

Clone o repositório oficial do projeto para o seu ambiente local:

```bash
# Via SSH (Recomendado)
git clone git@github.com:tads-cnat/tadsxandria.git

# Ou via HTTPS
git clone https://github.com/tads-cnat/tadsxandria.git

# Acesse a pasta raiz do projeto
cd tadsxandria
```

---

### 2.4 Configurando o Backend (Django REST Framework)

O backend do sistema reside inteiramente no diretório `backend/`.

1. **Acessar o diretório do backend:**
   ```bash
   cd backend
   ```

2. **Criar o ambiente virtual Python (`venv`):**
   ```bash
   python -m venv venv
   ```

3. **Ativar o ambiente virtual:**
   - **Windows (PowerShell):**
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
     *(Se houver restrição de execução no PowerShell, execute uma vez: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`).*
   - **Windows (CMD):**
     ```cmd
     .\venv\Scripts\activate.bat
     ```
   - **Linux / macOS:**
     ```bash
     source venv/bin/activate
     ```

4. **Instalar as dependências do Backend:**
   ```bash
   python -m pip install --upgrade pip
   pip install -r requirements.txt
   ```

5. **Executar as migrações do banco de dados:**
   ```bash
   python manage.py migrate
   ```

6. **Criar um superusuário administrativo:**
   ```bash
   python manage.py createsuperuser
   ```

7. **Iniciar a API em modo de desenvolvimento:**
   ```bash
   python manage.py runserver
   ```
   A API estará acessível em: [http://127.0.0.1:8000/](http://127.0.0.1:8000/)  
   Interface navegável do DRF: [http://127.0.0.1:8000/api/](http://127.0.0.1:8000/api/)

8. **Executar a suíte de testes do Backend:**
   ```bash
   python manage.py test
   ```

---

### 2.5 Configurando o Frontend (Angular)

Abra um **novo terminal** para configurar e executar a aplicação cliente:

1. **Acessar o diretório do frontend:**
   ```bash
   cd frontend
   ```

2. **Instalar as dependências do Node.js:**
   ```bash
   npm install
   ```

3. **Iniciar o servidor de desenvolvimento do Angular:**
   ```bash
   npm start
   # ou diretamente via Angular CLI:
   ng serve
   ```

4. **Acessar a aplicação no navegador:**
   - URL da aplicação web: [http://localhost:4200/](http://localhost:4200/)
   - O servidor Angular possui *Live Reload*: qualquer alteração em arquivos TypeScript, HTML ou CSS atualiza automaticamente a página.

5. **Executar os testes unitários do Frontend:**
   ```bash
   npm test
   # ou
   ng test
   ```

---

### 2.6 Extensões Recomendadas no VS Code

- **Python** & **Pylance** (Microsoft) — Suporte à linguagem Python e tipagem estática.
- **Black Formatter** (Microsoft) — Formatação automática do backend conforme a PEP 8.
- **Angular Language Service** (Angular) — Autocomplete, navegação e validação em templates Angular.
- **Prettier - Code Formatter** — Formatação consistente de TypeScript, HTML e CSS.
- **ESLint** — Linter estático para TypeScript/JavaScript.
- **Thunder Client** ou **Postman** — Teste rápido de endpoints da API REST diretamente na IDE.

---

## 3. Padrão de Commits (Conventional Commits)

A equipe adota o padrão **Conventional Commits** para padronizar o histórico do Git, facilitar *code reviews* e manter o rastreamento das issues da disciplina.

### 3.1 Estrutura da Mensagem

```
<tipo>(<escopo opcional>): <descrição no modo imperativo>

[corpo opcional com detalhes da implementação]

[rodapé opcional com referência à issue: ex: Closes #175]
```

---

### 3.2 Tipos Permitidos

| Tipo | Finalidade | Exemplo |
| :--- | :--------- | :------ |
| `feat` | Nova funcionalidade ou recurso para o usuário | `feat(api): implementar endpoint de submissao de projetos` |
| `fix` | Correção de bug ou falha de comportamento | `fix(auth): corrigir renovacao automatica do token JWT` |
| `docs` | Alterações exclusivamente em arquivos de documentação (`.md`) | `docs(guia-ds): atualizar guia para arquitetura pds distribuido` |
| `style` | Formatações, espaços ou ajustes de linter que não alteram a lógica | `style(frontend): aplicar formatacao prettier nos componentes` |
| `refactor` | Refatoração de código que não adiciona recurso nem corrige bug | `refactor(services): desacoplar validacao de perfil do serializer` |
| `test` | Criação ou ajuste de testes automatizados (unitários/integração) | `test(api): adicionar testes de integracao para login com JWT` |
| `chore` | Manutenção de dependências, builds, arquivos `.gitignore`, etc. | `chore(deps): atualizar angular core para versao 18` |
| `perf` | Melhorias específicas de performance | `perf(api): otimizar query de listagem com select_related` |

---

### 3.3 Escopos Recomendados para Arquitetura Distribuída

O escopo contextualiza a camada ou frente de trabalho:
- `(backend)` ou `(api)` — Endpoints, viewsets, serializers e models em `backend/`.
- `(frontend)` ou `(app)` — Telas, componentes e páginas em `frontend/`.
- `(services)` — Serviços de negócio no backend ou serviços HTTP no Angular.
- `(auth)` — Autenticação via JWT, interceptors, login e refresh tokens.
- `(models)` — Alterações no modelo de dados ou migrações do banco.
- `(docs)`, `(visao)`, `(cdu)`, `(bd)`, `(guia-ds)` — Artefatos de documentação em `doc/`.

---

### 3.4 Regras e Exemplos Práticos

1. **Mensagem no modo imperativo:** "adicionar", "corrigir", "implementar" (e não "adicionado" ou "corrigindo").
2. **Primeira letra minúscula** e **sem ponto final** no título do commit.
3. **Commits atômicos:** Separe commits de backend e de frontend sempre que possível para facilitar a revisão.
4. **Vínculo com Issues:** Conecte o commit à issue correspondente no GitHub:
   ```bash
   git commit -m "feat(api): adicionar endpoint de busca textual de projetos

   Adiciona suporte a filtros por titulo, resumo e tags na API DRF.
   Closes #182"
   ```

---

## 4. Padrões de Nomenclatura de Artefatos

### 4.1 Branches (Ramos do Git)

Toda tarefa deve ser executada em um ramo dedicado criado a partir da branch `main` atualizada.

**Padrão:**
```
<tipo>/<numero-issue>-<descricao-kebab-case>
```
*Ou formato simplificado:*
```
<numero-issue>-<descricao-kebab-case>
```

**Regras:**
- Utilizar apenas letras minúsculas, números e hífens.
- Indicar o número da issue associada.
- **É estritamente proibido realizar push direto na branch `main`.**

**Exemplos:**
- `feat/180-api-cadastro-projetos`
- `feat/182-tela-busca-projetos-angular`
- `fix/185-ajuste-headers-cors-jwt`
- `180-api-cadastro-projetos`

---

### 4.2 Estrutura de Diretórios e Arquivos

| Artefato | Padrão | Exemplo |
| :------- | :----- | :------ |
| **Backend Python (`backend/`)** | `snake_case` minúsculo | `serializers.py`, `views.py`, `models.py`, `services.py` |
| **Componentes Angular** | `kebab-case.component.*` | `projeto-lista.component.ts`, `projeto-lista.component.html` |
| **Serviços Angular** | `kebab-case.service.ts` | `projeto.service.ts`, `auth.service.ts` |
| **Modelos / Interfaces TypeScript** | `kebab-case.model.ts` | `projeto.model.ts`, `usuario.model.ts` |
| **Guards / Interceptors** | `kebab-case.guard.ts` / `*.interceptor.ts` | `auth.guard.ts`, `jwt.interceptor.ts` |
| **Documentação (`doc/`)** | `kebab-case` minúsculo | `doc/guia-ds/guia.md`, `doc/visao/doc-visao.md` |
| **Modelagens Astah (`.asta`)** | `snake_case` minúsculo | `projeto_class.asta` e `projeto_class.png` |

---

### 4.3 Convenções no Código-Fonte (Python e TypeScript)

#### Backend (Python / Django REST Framework — PEP 8):
- **Classes (Models, Serializers, Views, Services):** `PascalCase`  
  *Exemplos:* `Projeto`, `ProjetoSerializer`, `ProjetoViewSet`, `UsuarioService`.
- **Métodos e Funções:** `snake_case`  
  *Exemplos:* `criar_projeto()`, `get_queryset()`, `validar_periodo()`.
- **Variáveis locais e Parâmetros:** `snake_case`  
  *Exemplos:* `projeto_id`, `usuario_logado`, `dados_requisicao`.
- **Constantes:** `UPPER_SNAKE_CASE`  
  *Exemplos:* `STATUS_CHOICES`, `DEFAULT_PAGE_SIZE`.

#### Frontend (TypeScript / Angular Style Guide):
- **Classes, Interfaces e Enums:** `PascalCase`  
  *Exemplos:* `ProjetoComponent`, `Projeto`, `AuthResponse`, `StatusProjeto`.
- **Métodos, Funções e Propriedades:** `camelCase`  
  *Exemplos:* `obterProjetos()`, `carregarDetalhes()`, `isAutenticado`.
- **Constantes:** `UPPER_SNAKE_CASE` ou `camelCase` imutável  
  *Exemplos:* `API_URL`, `TOKEN_KEY`.

---

### 4.4 Issues e Pull Requests no GitHub

- **Títulos de Issues:**
  - `[Backend]: <Descrição da demanda na API>`
  - `[Frontend]: <Descrição da tela ou componente Angular>`
  - `[Docs]: <Descrição do documento a criar ou atualizar>`
  - `[Bug]: <Descrição do erro reportado>`
  *Exemplo:* `[Backend]: Implementar endpoint REST para avaliação de projetos`

- **Títulos de Pull Requests (PR):**
  - `[PR #<issue>]: <Resumo conciso da entrega>`
  *Exemplo:* `[PR #180]: Implementar cadastro e validação de projetos na API DRF`

---

## 5. Padrões de Codificação


---

### 5.1 Padrões do Backend (Django REST Framework)

1. **Uso de Serializers:**
   - Toda entrada e saída da API deve passar por um `Serializer` ou `ModelSerializer`.
   - Validações sintáticas e de formato devem ser implementadas nos métodos `validate_<campo>()` ou `validate()`.
2. **Camada de Services:**
   - Regras de negócio complexas (que envolvam múltiplos modelos, envio de e-mails ou cálculos) não devem ficar acumuladas nas Views nem nos Serializers. Devem ser isoladas em classes de serviço no backend.
3. **Padrão RESTful e Códigos de Status HTTP:**
   - `GET /api/v1/projetos/` ➔ `200 OK` (lista ou item obtido).
   - `POST /api/v1/projetos/` ➔ `201 Created` (recurso criado com sucesso).
   - `PUT/PATCH /api/v1/projetos/{id}/` ➔ `200 OK` (recurso atualizado).
   - `DELETE /api/v1/projetos/{id}/` ➔ `204 No Content` (recurso removido).
   - Erros de validação ➔ `400 Bad Request`.
   - Não autenticado ➔ `401 Unauthorized`.
   - Permissão negada para o perfil ➔ `403 Forbidden`.
   - Recurso não localizado ➔ `404 Not Found`.

---

### 5.2 Padrões do Frontend (Angular SPA)

1. **Princípio da Responsabilidade Única nos Componentes:**
   - Os componentes devem se ater exclusivamente a gerenciar o estado da tela e a interação do usuário.
2. **Encapsulamento de Chamadas HTTP em Services:**
   - **NUNCA** injete o `HttpClient` diretamente em componentes.
   - Crie sempre um serviço específico (ex: `ProjetoService`, `AuthService`) para realizar as requisições HTTP e retornar `Observable<T>`.
3. **Tipagem Forte com Interfaces:**
   - Não utilize o tipo `any` para respostas da API. Declare interfaces TypeScript que representem fielmente o contrato retornado pelo backend:
   ```typescript
   // frontend/src/app/models/projeto.model.ts
   export interface Projeto {
     id: number;
     titulo: string;
     resumo: string;
     orientador: string;
     dataSubmissao: string;
   }
   ```
4. **Proteção de Rotas com Guards:**
   - Rotas que exigem login (ex: cadastro de projetos ou painel do orientador) devem ser protegidas por `CanActivate` (ex: `authGuard`).

---

### 5.3 Comunicação HTTP, JSON e Autenticação JWT

- A comunicação entre o cliente Angular e o backend DRF deve ser **estritamente em formato JSON** (RNF08).
- A autenticação é realizada via **JWT (JSON Web Token)** de forma *stateless* (RNF03):
  1. O usuário submete credenciais para `/api/v1/auth/token/`.
  2. O backend responde com os tokens `access` e `refresh`.
  3. O frontend armazena o token e, via **HttpInterceptor**, injeta o cabeçalho em todas as requisições autenticadas:
     ```http
     Authorization: Bearer <seu_access_token>
     ```
- Configuração de **CORS (Cross-Origin Resource Sharing):** No backend, o pacote `django-cors-headers` deve permitir requisições originadas do host do frontend Angular (`http://localhost:4200`).

---

## 6. Rotina de Trabalho da Equipe na Iteração

### 6.1 Modelo de Processo e Comunicação

- **Duração da Iteração:** Iterações semanais.
- **Reunião Presencial Semanal de Orientação:**
  - **Quando:** Terças-feiras, das 09:30 às 10:30.
  - **Local:** IFRN Campus Natal-Central.
  - **Objetivo:** Validação dos incrementos com o professor/orientador, alinhamento técnico e planejamento da próxima iteração.
- **Comunicação:** Grupo no **Whatsapp**

---

### 6.2 Fases do Ciclo de Cada Iteração

#### Fase 1: Planejamento da Iteração (Planning)
- A equipe define as prioridades com base no feedback da orientação.
- Criação e detalhamento das **Issues no GitHub** (dividindo tarefas de backend e frontend).

#### Fase 2: Desenvolvimento em Paralelo
- Criação das branches a partir da `main`.
- O desenvolvedor de backend implementa models, serializers, services e endpoints.
- O desenvolvedor de frontend cria componentes e interfaces no Angular.

#### Fase 3: Integração e Validação do Fluxo
- Conexão do serviço Angular com a API Django em execução local.
- Validação do fluxo ponta a ponta (requisição, resposta, renderização e tratamento de erros visuais).

#### Fase 4: Code Review e Definição de Pronto (DoD)
- Abertura de Pull Request no GitHub apontando para a branch `main`.
- Pelo menos **1 colega de equipe** realiza a revisão de código (*Peer Review*).

#### Fase 5: Demonstração e Retrospectiva
- Apresentação da funcionalidade integrada durante a orientação de terça-feira.
- Retrospectiva rápida da equipe: identificação de problemas de comunicação ou técnicos e ações de melhoria para a próxima iteração.

---


#### Comandos Úteis

1. **Sincronizar a branch principal:**
   ```bash
   git checkout main
   git pull origin main
   ```

2. **Criar ou acessar a branch da tarefa:**
   ```bash
   # Criar nova branch para a tarefa
   git checkout -b feat/180-api-projetos

   # Ou retornar a uma branch existente
   git checkout feat/180-api-projetos
   ```

3. **Mesclar atualizações da main na sua branch:**
   ```bash
   git merge main
   ```

4. **Commits atômicos no padrão Conventional Commits:**
   ```bash
   git status
   git add backend/app/serializers.py
   git commit -m "feat(api): adicionar validacao de campos obrigatorios no ProjetoSerializer"
   ```

5. **Enviar para o repositório remoto:**
   ```bash
   git push -u origin feat/180-api-projetos
   ```

---

## 7. Documentos e Links de Referência

- [Documento de Visão do TADSxandria](../visao/doc-visao.md)
- [Modelo de Casos de Uso](../cdu/cdu.md)
- [Modelo de Dados (Banco de Dados)](../bd/bd.md)
- [Protótipos de Interface](../prototipos/prototipos.md)
- [Documentação Oficial do Django REST Framework](https://www.django-rest-framework.org/)
- [Documentação Oficial do Angular](https://angular.dev/)
- [Especificação de Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/)
- [Guia de Estilo PEP 8 (Python)](https://peps.python.org/pep-0008/)
- [Angular Style Guide Oficial](https://angular.dev/style-guide)
