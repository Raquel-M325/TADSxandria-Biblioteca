# Modelo de Dados

## Histórico de Revisões

| Data | Versão | Descrição | Autores |
| :--: | :----: | :-------: | :-----: |
| 17/05/2026 | 1.0.0 | Versão inicial |  Arthur Mariz, Arthur Fontenele, Ana Barbosa, Beatriz Borba, Gustavo Dias, Erick Job, Miguel da Hora e Raquel Martiniano |
| 05/09/2026 | 2.0.0 | Versão revisada |  Arthur Mariz, Arthur Fontenele, Ana Barbosa, Gustavo Dias, Miguel da Hora e Raquel Martiniano |
| 14/09/2026 | 2.1.1 | Versão de atualização de modelo |  Arthur Mariz, Arthur Fontenele, Ana Barbosa, Gustavo Dias, Miguel da Hora e Raquel Martiniano |
| 15/09/2026 | 2.2.0 | Atualização do ER |  Arthur Mariz, Arthur Fontenele, Ana Barbosa, Gustavo Dias, Miguel da Hora e Raquel Martiniano |
| 15/09/2026 | 2.2.1 | Atualização do Relacional |  Arthur Mariz, Arthur Fontenele, Ana Barbosa, Gustavo Dias, Miguel da Hora e Raquel Martiniano |
| 18/09/2026 | 2.3.0 | Atualização do dicionário de dados |  Arthur Mariz, Arthur Fontenele, Ana Barbosa, Gustavo Dias, Miguel da Hora e Raquel Martiniano |
| 02/10/2026 | 2.3.1 | Correção do diagrama ER e Relacional |  Arthur Mariz, Arthur Fontenele, Ana Barbosa, Gustavo Dias, Miguel da Hora e Raquel Martiniano |



## 1. Diagrama ER

![Substitua pela imagem do diagrama ER...](imgs/bd.png)
> Substitua pela imagem do diagrama ER...

[LINK para o arquivo com o modelo](#)

## 2. Modelo Relacional

![Substitua pela imagem do Modelo Relacional...](imgs/er_relacional.png)
> Substitua pela imagem do Modelo Relacional...

[LINK para o arquivo com o modelo](#)

## 3. Dicionário de Dados

--- 
**Tabela** : Usuario

*Descrição* : Armazena os dados dos usuários logados no sistema

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| email | endereço de email do usuário | VARCHAR | 254 | &#9744;  | &#9745; | &#9744; | &#9745; | &#9745; |  |  | 
| nome | nome do usuário | CHAR | 255 | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; |  |  | 
| senha | senha criptografada do sistema | VARCHAR | 128 | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; |  |  | 
| login | login do sistema | VARCHAR | 254 | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; |  |  | 
| matricula | matricula do usuário | CHAR | 14 | &#9745;  | &#9744; | &#9744; | &#9744; | &#9745; |  |  |
| Perfil | Tipo de usuário | ENUM | 4 | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; | Comum |  |
| pendente_aprovacao_orientador | Pendência de aprovação para alteração de tipo para orientador | BOOLEAN | 1 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | False |  |


--- 
**Tabela** : Avaliação

*Descrição* : Armazena as notas e comentários dados por usuários aos projetos.

*Observações* : Chave primária composta pelas chaves estrangeiras.

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_projeto | Referência ao projeto avaliado | INT | 8 | &#9744;  | &#9745; | &#9745; | &#9744; | &#9744; |  |  |
| id_usuario | Referência ao usuário avaliador | INT | 8 | &#9744;  | &#9745; | &#9745; | &#9744; | &#9744; |  |  |
| nota | Nota atribuída ao projeto | INT | 4 | &#9745;  | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
| comentario | comentário a respeito do projeto | TEXT | 255 | &#9745;  | &#9744; | &#9744; | &#9744; | &#9744; |  |  |

--- 
**Tabela** : Favorito

*Descrição* : Tabela associativa que registra quais projetos foram favoritados/salvos por quais usuários.

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_projeto | Referência ao projeto favoritado | INT | 8 | &#9744;  | &#9745; | &#9745; | &#9744; | &#9744; |  |  |
| id_usuario | Referência ao usuário que favoritou | INT | 8 | &#9744;  | &#9745; | &#9745; | &#9744; | &#9744; |  |  |

--- 
**Tabela** : Participacao

*Descrição* : Gerencia a relação de usuários participantes nas etapas dos projetos.

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador da participação | INT | 8 | &#9744; | &#9745; | &#9744; | &#9745; | &#9745; |  |  |
| id_etapaprojeto | Referência à etapa do projeto | INT | 8 | &#9744;  | &#9745; | &#9745; | &#9744; | &#9744; |  |  |
| id_usuario | Referência ao usuário | INT | 8 | &#9744;  | &#9745; | &#9745; | &#9744; | &#9744; |  |  |
| tipo | Papel do usuário na etapa | ENUM | 4 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
| ativo | Indica se a participação está ativa | BOOLEAN | 1 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
| participante | Objeto usuário com dados dele | Usuario | 655 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |

--- 
**Tabela** : EtapaProjeto

*Descrição* : Registra as diferentes etapas associadas a um projeto específico.

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador da EtapaProjeto | INT | 8 | &#9744; | &#9745; | &#9744; | &#9745; | &#9745; |  |  |
| fase | fase do projeto (web, distribuído ou corporativo) | ENUM | 4 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
| status | Situação atual da etapa | ENUM | 4 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
| descricao_complementar | Detalhes adicionais da etapa | VARCHAR | 255 | &#9745; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
| data_publicacao | data de publicação do projeto | DATETIME |  | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |  
| data_finalizacao | data de finalização do projeto | DATETIME |  | &#9745; | &#9744; | &#9744; | &#9744; | &#9744; |  |  | 
| orientador | Objeto usuario referente ao orientador da etapa | Usuario | 655 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
| repositorio | contém o link para acessar o repositório | URL| 500 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
| id_projeto | Referência ao projeto | INT | 8 | &#9744; | &#9744; | &#9745; | &#9744; | &#9744; |  |  |
| id_midia | Referência a midia | INT | 8 | &#9744; | &#9744; | &#9745; | &#9744; | &#9744; |  |  |


--- 

**Tabela** : Tecnologia

*Descrição* : Armazena os dados das tecnologias presentes nos projetos

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador único da tecnologia | INT | 8 | &#9744; | &#9745; | &#9744; | &#9745; | &#9745; | ------- | ----- |
| nome | nome do tipo da tecnologia | VARCHAR | 255 | &#9744; | &#9745; | &#9744; | &#9744; | &#9744; |  |  |
| icone | Caminho/URL o arquivo da imagem | VARCHAR | 255 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  | 

--- 
**Tabela** : Projeto

*Descrição* : Armazena os dados dos projetos

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador do Projeto | INT | 8 | &#9744; | &#9745; | &#9744; | &#9745; | &#9745; |  |  |
| titulo | titulo do projeto | CHAR | 255 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
| avaliacao | avaliação referente ao desempenho do trabalho | DOUBLE | | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; | 0.0 |  | 
| descricao | texto descritivo do projeto | TEXT | 500 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  | 
| data_criacao | data de criação do projeto | DATETIME | | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  | 
| resumo | contem um texto resumido sobre o projeto | TEXT | 2000 | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; |  |  | 
| logotipo | caminho da imagem da logo do projeto | VARCHAR | 255 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  | 
| id_categoria | Categoria principal do projeto | INT | 8 | &#9744;  | &#9744; | &#9745; | &#9744; | &#9744; |  |  |

--- 
**Tabela** : PLATAFORMA_ETAPAPROJETO

*Descrição* : Tabela associativa (N:M) entre as etapas do projeto e as plataformas alvos.

*Observações* : Chave primária composta.

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_etapaprojeto | Referência à etapa do projeto | INT | 8 | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; |  |  |
| id_plataforma | Referência à plataforma vinculada | INT | 8 | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; |  |  |

---

**Tabela** : Categoria

*Descrição* : Armazena os dados da categoria

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| nome | Nome da categoria | VARCHAR | 255 | &#9744;  | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
| id | Identificador único da categoria | INT | 8 | &#9744;  | &#9745; | &#9744; | &#9745; | &#9745; |  |  | 

--- 
**Tabela** : CategoriaSecundaria

*Descrição* : Tabela associativa que permite atribuir mais de uma categoria a um projeto.

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_projeto | Referência ao projeto | INT | 8 | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; |  |  |
| id_categoria | Referência à categoria adicional | INT | 8 | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; |  |  |

--- 
**Tabela** : Plataforma

*Descrição* : Armazena o tipo da plataforma

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador da plataforma | INT | 8 | &#9744; | &#9745; | &#9744; | &#9745; | &#9745; |  |  |
| nome | Nome da plataforma | VARCHAR | 255 | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; |  |  |
| icone | Url do ícone associado a plataforma | VARCHAR | 255 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |

--- 
**Tabela** : Documento

*Descrição* : Armazena referências a documentos anexados ou gerados durante a etapa do projeto.

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador da documento | INT | 8 | &#9744; | &#9745; | &#9744; | &#9745; | &#9745; |  |  |
| titulo | Titulo da documento | VARCHAR | 255 | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; |  |  |
| url | Url do caminho do documento | VARCHAR | 255 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |

---

**Tabela** : Midia

*Descrição* : Armazena referências às midías anexadas ou gerados durante a etapa do projeto.

*Observações* : ...

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id | Identificador da mídia | INT | 8 | &#9744; | &#9745; | &#9744; | &#9745; | &#9745; |  |  |
| principal | Indica se a mídia é a principal para visualização | BOOLEAN | 1 | &#9744;  | &#9744; | &#9744; | &#9745; | &#9744; |  |  |
| url | Url do caminho associado a mídia | VARCHAR | 255 | &#9744; | &#9744; | &#9744; | &#9744; | &#9744; |  |  |
---

**Tabela** : ETAPAPROJETO_DOCUMENTO

*Descrição* : Tabela associativa (N:M) que vincula documentos específicos a uma etapa do projeto.

*Observações* : Chave primária composta.

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_etapaprojeto | Referência à etapa do projeto | INT | 8 | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; |  |  |
| id_documento | Referência ao documento | INT | 8 | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; |  |  |

--- 
**Tabela** : ETAPAPROJETO_TECNOLOGIA

*Descrição* : Tabela associativa (N:M) que indica quais tecnologias foram usadas em qual etapa.

*Observações* : Chave primária composta.

| Colunas | Descrição | Tipo de Dado | Tamanho | Null | PK | FK | Unique | Identity | Default | Check | 
| ------- | --------- | ------------ | ------- | ---- | -- | -- | ------ | -------- | ------- | ----- |
| id_etapaprojeto | Referência à etapa do projeto | INT | 8 | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; |  |  |
| id_tecnologia | Referência à tecnologia utilizada | INT | 8 | &#9744; | &#9745; | &#9745; | &#9744; | &#9744; |  |  |
