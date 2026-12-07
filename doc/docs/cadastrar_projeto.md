# Requisito original
O sistema deve permitir que o Orientador submeta um PDS para o sistema.

# História de usuário
Como orientador,
quero submeter um novo PDS,
para registrar os projetos que faço parte ou participei.

# Critérios de aceitação
1. Dado que o orientador está na tela de submissão de projeto,
quando clicar em "Submeter",
então um novo Projeto é cadastrado no com as informações inseridas.

2. Dado um título já existente,
quando clicar em "Submeter",
então o sistema bloqueia e avisa a existência de um projeto com aquele título.

3. Dado uma data inexistente,
quando clicar em "Submeter",
então o sistema bloqueia e avisa que a data de criação é inexistente.

4. Dado a falta de participantes,
quando clicar em "Submeter",
então o sistema bloqueia e avisa a que é preciso no mínimo um participante.