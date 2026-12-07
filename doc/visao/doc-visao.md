# Documento de Visão

## Histórico de Revisões

| Data | Versão | Descrição | Autores |
| :--: | :----: | :-------: | ------- |
| 07/04/2026 | 1.0 | Versão inicial |  Ana Barbosa, Gustavo Dias, Miguel Rodrigues, Raquel Martiniano |
| 25/04/2026 | 1.1 | Versão com correções no documento de visão nos tópicos 2, 3, 7 e 8 |  Ana Barbosa, Gustavo Dias, Miguel Rodrigues, Raquel Martiniano, Arthur da Silva Mariz, Erick Job e Beatriz Barbosa |
| 06/05/2026 | 1.2 | Versão com correções no documento de visão no tópico 8 |  Ana Barbosa, Gustavo Dias, Miguel Rodrigues, Raquel Martiniano, Arthur da Silva Mariz, Arthur Fontenele, Erick Job e Beatriz Barbosa |
| 04/06/2026 | 1.3 | Versão com correções no documento de visão no tópico 8 |  Ana Barbosa, Gustavo Dias, Miguel Rodrigues, Raquel Martiniano, Arthur da Silva Mariz, Arthur Fontenele, Erick Job e Beatriz Barbosa |
| 01/09/2026 | 1.4 | Versão com correções no documento de visão no tópico 1, 2, 3, 4, 5, 7 e 9 |  Ana Barbosa, Gustavo Dias, Miguel Rodrigues, Raquel Martiniano, Arthur da Silva Mariz, Arthur Fontenele |
| 03/09/2026 | 1.5 | Versão com correções no documento de visão no tópico 7 e 8 |  Ana Barbosa, Gustavo Dias, Miguel Rodrigues, Raquel Martiniano, Arthur da Silva Mariz, Arthur Fontenele |
| 20/09/2026 | 1.6 | Versão com correções no documento de visão no tópico 3, 7 e 8 |  Ana Barbosa, Gustavo Dias, Miguel Rodrigues, Raquel Martiniano, Arthur da Silva Mariz, Arthur Fontenele |





## 1. Visão Geral do Sistema Proposto

A nossa proposta é criar um sistema web que funcione como um repositório público dos trabalhos e projetos desenvolvidos pelos discentes do curso de TADS da DIATINF, beneficiando a comunidade acadêmica ao permitir guardar e pesquisar sobre os PDS's já produzidos e em desenvolvimento pelos alunos do curso.

## 2. Descrição do Problema
| | |
| :-: | --- |
| **Problema** | Na atualidade, no curso de TADS da DIATINF IFRN-CNAT, nota-se que não existe algum meio de preservar os PDS dos discentes. |
| **Afeta** | Afeta a comunidade de TADS DIATINF IFRN ao não permitir revisitar esses trabalhos e fadá-los ao esquecimento. |  
| **Impacta** | Impacta os alunos de TADS ao superar o imbróglio existente ao oferecer modos para depositar, salvar, compartilhar e visualizar os PDS’s. |
| **Solução** | A implementação de um sistema web que funcione como repositório público para trabalhos e projetos desenvolvidos pelos discentes do curso de TADS da DIATINF solucionaria esse problema e proporcionaria o acesso ao conhecimento e a perpetuação desses projetos. |

## 3. Descrição dos Usuários 

| Usuário | Descrição | Responsabilidades |
| :----- | :------- | :-------------- |
| Visitante | Usuário não autenticado que explora os conteúdos públicos do sistema de forma restrita | <br>- Pesquisar por projetos <br>- Visualizar informações superficiais na tela de detalhamento dos projetos <br>- Compartilhar projetos <br> - Navegar pelo sistema com acesso restrito às funcionalidades |
| Comum | Usuário autenticado que possui acesso total às funcionalidades de navegação da plataforma e restrito das de gerência de projetos | <br>- Visualizar informações superficiais na tela de detalhamento dos projetos  <br>- Baixar a documentação dos projetos em PDF <br>- Ler a documentação dos projetos pelo navegador <br>- Comentar na página de um projeto e avaliá-lo <br>- Contribuir em projetos <br>- Compartilhar projetos via link <br>- Acessar e gerenciar seu perfil de usuário <br>- Acessar o painel de gerenciamento de projetos <br>- Editar, de forma limitada, os dados dos projetos dos quais participa  |
| Orientador | Usuário autenticado que possui acesso total às funconalidades de navegação e de gerência de projetos | <br>- Visualizar informações superficiais na tela de detalhamento dos projetos <br>- Baixar a documentação dos projetos em PDF <br>- Ler a documentação dos projetos pelo navegador <br>- Comentar na página de um projeto e avaliá-lo <br>- Compartilhar projetos via link <br>- Acessar e gerenciar seu perfil de usuário <br>- Acessar o painel de gerenciamento de projetos <br>- Submeter projetos à plataforma <br>- Atribuir usuários comuns/Orientandos aos seus projetos <br>- Editar integralmente os dados dos projetos dos quais participa <br>- Atribuir projeto existente a uma nova etapa/equipe |
| Administrador | Usuário responsável pela adição e atualização de categorias e tecnologias e seus adereços, além da moderação dos conteúdos postados na plataforma | <br>- Ter acesso integral a todos os projetos <br>- Gerenciar usuários cadastrados <br>- Gerenciar projetos (editar, excluir, moderar) <br>- Adicionar categorias e tecnologias no BD e respectivas imagens. |

## 4. Descrição do Ambiente dos Usuários

O ambiente pode ser acessado publicamente pelos usuários, necessitando apenas de um dispositivo móvel ou computador com acesso à internet e um navegador web (browser). Os usuários podem acessar certas funcionalidades de acordo com seu perfil. Muitas ações demandam pouco esforço para serem executadas, como avaliar projetos, publicar ideias, visualizar participações de projetos, entre outros.

## 5. Principais Necessidades dos Usuários

<!--  Apresentadas no formato de tópicos -->

1. **Dificuldade em encontrar projetos anteriores**
   - Muitos professores e alunos têm dificuldade em localizar PDS já desenvolvidos.
   - Falta de um local centralizado para busca desses projetos.

2. **Perda de projetos ao longo do tempo**
   - Projetos acabam se perdendo por falta de armazenamento adequado.
   - Dificuldade em manter um histórico acessível dos trabalhos desenvolvidos.

3. **Dificuldade em saber se uma ideia já foi desenvolvida**
   - Alunos podem desenvolver projetos semelhantes sem saber que já existem.
   - Falta de informação sobre projetos anteriores e seus autores.

## 6. Alternativas Concorrentes

1. **Memória IFRN**
   - Manter: Ferramenta que possibilita aumentar e diminuir o tamanho das letras.
   - Distanciar: Ineficiência da aba de “ajuda”.

2. **GitHub**
   - Manter: Sistema de colaboração: comentários.
   - Distanciar: Interface complexa para iniciantes.

3. **Google Acadêmico**
   - Manter: Opção de salvar um conteúdo para visualizar depois.
   - Distanciar: Sem opção para temas do fundo.

4. **Repositório UFRN**
   - Manter: Opção de trocar o tema da página.
   - Distanciar: Disponibilização de arquivos apenas em PDF.

## 7. Regras de Negócio

| ID  | Regra | Descrição |
| :-: | ----- | --------- |
| RN01 | Critério de Recomendações | O sistema deve recomendar projetos aos usuários com base na quantidade de estrelas e nas categorias dos conteúdos. |
| RN02 | Permissões de Administrador | Os usuários com perfil de administrador devem ter acesso a todas as funcionalidades do sistema. |
| RN03 | Status de Progresso | Os projetos devem possuir um status indicando seu progresso (ex: Em andamento, Descontinuado, Finalizado). |
| RN04 | Validação de arquivos | Apenas documentos e imagens vinculados ao projeto que possuam formato e tamanho permitidos podem ser enviados (ex: .PNG e .JPG de até 10MB). |
| RN05 | Orientação Obrigatória | Todo projeto deve ter pelo menos um Orientador vinculado. |
| RN06 | Permissões de Orientando | Os usuários com perfil de Orientando devem ter acesso restrito às funcionalidades de gerenciamento de projetos. |
| RN07 | Autenticação | Certas funcionalidades do sistema devem exigir a autenticação do usuário. |
| RN08 | Equipe Obrigatória | Todo projeto deve ter pelo menos um Orientando vinculado para ser publicado. |
| RN09 | Fases do Projeto | Um projeto pode ter diferentes fases, como `Dev. Web` e `Dev. Distríbuido` |
| RN10 | Criterio de Avaliação Pública | A avaliação pública é uma nota de 0 até 5. A avaliação pública geral considera a seguinte média ponderada: $\frac{\sum (\text{Nota} \times \text{Quantidade de Avaliações})}{\text{Total de Avaliações}}$ |
| RN11 | Tecnologias Obrigatórias | Projetos de desenvolvimento de sistemas devem ter pelo menos uma tecnologia vinculada, como Python, TypeScript, PostgreSQL, entre outras. |
| RN12 | Disponibilidade de Filtros | A ferramenta de pesquisa deve possuir múltiplos filtros. |
| RN13 | Logs de Administrador |  Toda ação de moderação deve ser registrada com data, hora e ID do Administrador. |
| RN14 | Uma fase em andamento |  Um projeto só pode ter no máximo uma fase com status em andamento. |
| RN15 | Validação de orientador |  Para se cadastrar como orientador, o usuário precisa passar pela validação de orientador. |
| RN16 | Inatividade do projeto | Um projeto não finalizado que não sofre alterações num período de mais 6 meses deve se tornar abandonado. |
| RN17 | Guardar histórico do projeto | Um projeto deve ter suas fases salvas e dados correspondentes. |
| RN18 | Prioridade de visualização de etapa de projeto | A etapa apresentada como principal na página de visualização de um projeto deve ser primeiro pelo status em andamento, fase decrescente e data de publicação. |


## 8. Requisitos Funcionais

| Código | Nome | Usuário | Descrição | Prioridade |
| :----: | ---- | ------- | ---------- | ---------- |
| RF01 | Cadastrar conta | Visitante | Usuário poderá cadastrar uma conta no site. | Média |
| RF02 | Login | Visitante | O usuário pode acessar o formulário de _login_ e preencher as informações, email e senha, para entrar no sistema. | Média |
| RF03 | Compartilhar projeto | TODOS | Usuário poderá compartilhar projetos via link. | Baixa |
| RF04 | Editar projeto | Orientado, Orientador | O usuário pode editar e adicionar novas informações ao projeto. | Alta |
| RF05 | Filtro de pesquisas | TODOS | O usuário vai poder listar projetos por diversos critérios por meio de filtros. | Alta |
| RF06 | Comentar | Comum, Orientado e Orientador | O usuário é capaz de comentar na aba de comentários de uma página de projeto. | Baixa |
| RF07 | Dar avaliação | Comum, Orientado, Orientador | O usuário é capaz de avaliar os projetos em até 5 estrelas. Quanto maior o número de estrelar, mais satisfatório foi o projeto para o usuário. | Média |
| RF08 | Acessar Projetos Recentes | TODOS | O usuário é capaz de acessar a aba recentes e listar os projetos mais recentes lançados no sistema. | Baixa |
| RF09 | Modo escuro | TODOS | O usuário é capaz de alterar a interface para o modo escuro para ajustar melhor na visão. | Baixa |
| RF10 | Recuperar senha | Comum, Orientado, Orientador | O usuário é capaz de recuperar a senha, inserindo e confirmando uma nova senha. | Baixa |
| RF11 | Favoritar projetos | Comum, Orientando, Orientador | O usuário poderá favoritar os seus projetos já cadastrados no site, o que mais se interessou ou gostou, mantendo os projetos favoritos salvo na conta do usuário. | Baixa |
| RF12 | Baixar documentação do projeto | Comum, Orientado e Orientador | O usuário poderá baixar a documentação do projeto específico em PDF no site. | Média |
| RF13 | Ler documentação do projeto | Comum, Orientado e Orientador | O usuário poderá acessar a documentação de um projeto específico pelo navegador. | Baixa |
| RF14 | Mudar o contraste  | TODOS | O usuário poderá selecionar a opção da mudança da cor de fundo do site de modo contraste para a cor mais escura. | Baixa |
| RF15 | Mudar tamanho da fonte  | TODOS | O usuário poderá selecionar a mudança do tamanho da letra, para facilitar a leitura, caso esteja muito grande ou pequena. | Baixa |
| RF16 | Acessar meu perfil | Comum, Orientado e Orientador | O usuário poderá acessar seu perfil de usuário, editar informações e estética. | Baixa |
| RF17 | Acessar perfis de usuários | TODOS | O usuário poderá acessar o perfil de outros usuários e ver quais projetos tal colaborou. | Baixa |
| RF18 | Pesquisar projetos | TODOS | O usuário pode acessar a página de busca e procurar projetos com a barra de pesquisa e filtros cadastrados no sistema. | Alta |
| RF19 | Listar projetos mais avaliados | TODOS | O usuário pode acessar na página inicial uma lista com os projetos mais avaliados no sistema | Médio |
| RF20 | Visualizar Projeto | TODOS | O usuário pode abrir a página de um projeto específico para visualizar metadados e sintese dele. | Alta |
| RF21 | Configurações de conta | Comum, Orientado e Orientador  | O usuário pode acessar a página de configurações de conta e alterar seus dados. | Médio |
| RF22 | Alterar nome público | Comum, Orientado e Orientador  | O usuário pode acessar a página de configurações de conta e alterar seu nome público. | Baixa |
| RF23 | Alterar senha | Comum, Orientado e Orientador  | O usuário pode acessar a página de configurações de conta e alterar sua senha atual. | Baixa |
| RF24 | Alterar e-mail | Comum, Orientado e Orientador  | O usuário pode acessar a página de configurações de conta e alterar seu e-mail atual. | Baixa |
| RF25 | Acessar página de ajuda | TODOS | O usuário pode acessar a página de Ajuda e visualizar as dúvidas mais comuns sobre o sistema. | Baixa |
| RF26 | Acessar página de contato | TODOS | O usuário pode acessar a página de Contato e ter acesso aos dados de contato da equipe do sistema. | Baixa |
| RF27 | Enviar Mensagem de Contato | TODOS | O usuário pode acessar a página de Contato e enviar mensagens, dúvidas ou sugestões preenchendo um formulário. | Baixa |
| RF28 | Alterar orientação | Orientador | O usuário pode transferir seu papel de orientador em um projeto para outro orientador | Média |
| RF29 | Acessar Painel de usuário | Comum, Orientado e Orientador | O usuário autenticado poderá acessar o painel pessoal, onde poderá gerenciar suas informações, projetos que participa e seu perfil. | Alta |
| RF30 | Acessar Painel Administrativo | Administrador | O sistema deve permitir que o Administrador acesse um painel exclusivo com visão integral da plataforma, incluindo todos os projetos, usuários e configurações do sistema. | Alta |
| RF31 | Gerenciar Usuários Cadastrados | Administrador | O sistema deve permitir que o Administrador visualize, edite, ative, desative ou remova usuários cadastrados na plataforma. | Média |
| RF32 | Gerenciar Projetos | Administrador | O sistema deve permitir que o Administrador visualize, edite, exclua e modere todos os projetos publicados na plataforma. | Média |
| RF33 | Gerenciar Categorias | Administrador | O sistema deve permitir que o Administrador adicione, edite e remova categorias disponíveis na plataforma. | Alta |
| RF34 | Gerenciar Tecnologias | Administrador | O sistema deve permitir que o Administrador adicione, edite e remova tecnologias disponíveis para categorização de projetos, incluindo o upload de imagem (ícone/logo) para cada tecnologia. | Alta |
| RF35 | Cadastrar projeto | Orientador | O sistema deve permitir que o Orientador submeta um PDS para o sistema | Alta |
| RF36 | Visualizar projetos similares | TODOS | O sistema deve permitir que seja listado projetos similares ao projeto que o usuário esteja visualizando | Alta |
| RF37 | Alterar status da fase | Orientador | O orientador pode alterar o status da fase em que o projeto se encontra. | Baixa |
| RF38 | Validar orientador | Administrador | O administrador pode validar se o usuário pode se cadastrar como orientador. | Média |
| RF39 | Visualizar histórico do projeto | TODOS | O usuário pode visualizar o histórico das etapas do projeto. | Baixa |
| RF40 | Alterar visualização de fases | TODOS | O usuário pode alterar qual etapa está visualizando de um projeto | Alto |

<!--  **Prioridade**: alta, média ou baixa -->

## 9. Requisitos Não-funcionais

| Código | Nome | Descrição | Categoria | Classificação |
| :----: | ---- | --------- | --------- | ------------- |
| RNF01 | Back-end Framework Django | Para desenvolvimento do projeto, deve ser utilizado no back-end o framework Django, que utiliza a linguagem de programação Python. | Implementação | Obrigatória |
| RNF02 | Front-end Framework Angular | Para desenvolvimento do projeto, deve ser utilizado o framework front-end de desenvolvimento web Angular, que utiliza a linguagem de programação Typescript.| Implementação | Obrigatório |
| RNF03 | Autenticação via Tokens | O sistema deve utilizar tokens (como JWT) para gerenciar a autenticação e autorização das requisições do frontend para a API, mantendo a comunicação stateless. | Segurança | Obrigatório |
| RNF04 | Disponibilidade | O sistema deve estar disponível durante todo o dia, com disponibilidade mensal de 99% do tempo. | Confiabilidade | Obrigatório |
| RNF05 | Fidelidade da Interface | A interface do sistema deve se manter consistente nos navegadores mais utilizados, como Google Chrome, Firefox, Microsoft Edge. | Usabilidade | Desejável | 
| RNF06 | Identificação do estado de desenvolvimento do projeto | Cada projeto deve informar o estado em que se encontra | Implementação | Obrigatório |
| RNF07 | Textos diretos | Por ter muita informação, o sistema deve dar clareza nas informações, não sendo poluído demais ao ponto do usuário não consiga processar bem as informações que precisava | Interface | Desejável |
| RNF08 | Comunicação em JSON | Toda a troca de dados entre o cliente e o servidor deve ocorrer de forma padronizada via requisições HTTP, utilizando estritamente o formato JSON. | Suportabilidade | Obrigatório |
| RNF09 | Tempo de Resposta da API | A API REST deve processar e retornar os dados em um tempo aceitável para não comprometer a fluidez da interface. | Desempenho | Obrigatório |
| RNF10 | Uso do Django REST Framework | O backend do sistema deve ser construído utilizando a biblioteca Django REST Framework para a criação dos endpoints da API, garantindo o padrão arquitetural RESTful, serialização nativa e roteamento adequado. | Implementação | Obrigatório |

<!--
> **Categoria**: usabilidade, confiabilidade, performance, suportabilidade, restrição de projeto, implementação, interface e requisito físico - segundo classificação [FURP+](https://pt.wikipedia.org/wiki/FURPS).

> **Classificação**: desejável ou obrigatório.
-->
