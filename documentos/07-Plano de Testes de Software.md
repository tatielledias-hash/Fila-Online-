# Plano de Testes de Software

Pré Requsitos: [Especificação do Projeto](https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2025-2-e1-proj-web-t11-pmv-ads-2025-2-e1-filaonline-t11/blob/main/documentos/02-Especifica%C3%A7%C3%A3o%20do%20Projeto.md) e [Projeto de Interface](https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2025-2-e1-proj-web-t11-pmv-ads-2025-2-e1-filaonline-t11/blob/main/documentos/04-Projeto%20de%20Interface.md) 

Os requisitos para realização dos testes de software são:
- Site publicado na internet;
- Navegador da internet: Chrome, Firefox ou Edge.

Os testes funcionais a serem realizados na aplicação são descritos a seguir.
## Login e Cadastro

| Caso de teste | Requisitos associados | Objetivo do teste | Passos | Critérios de êxito | Responsável |
|---------------|-----------------------|-------------------|--------------|-------------------|-------------|
| **CT-01: Verificar cadastro e login de usuário** | • RF-01: A aplicação deve permitir cadastrar uma conta.<br>• RF-02: A aplicação deve permitir fazer o login em sua conta. | Validar se o sistema permite cadastro de nova conta e login com credenciais válidas. | 1. Acessar a página inicial.<br>2.Acessar o Login no header.<br>3. Clicar em "Cadastre-se".<br>4. Preencher todos os campos (nome, e-mail, senha).<br>5. Confirmar cadastro.<br>6. Fazer login com as credenciais criadas. | O sistema deve criar a conta, exibir mensagem de sucesso e permitir login imediato após o cadastro. | Ricardo |

---

## Escolha de Serviço (Fila e Pedido)

| Caso de teste | Requisitos associados | Objetivo do teste | Passos | Critérios de êxito | Responsável |
|---------------|-----------------------|-------------------|--------------|-------------------|-------------|
| **CT-02: Verificar escolha entre fila online e pedido para retirada** | • RF-03: A aplicação deve permitir ao usuário escolher entre entrar na fila online ou fazer um pedido e retirar no local.    | Testar se o usuário consegue selecionar o tipo de serviço desejado.                       | 1. Entrar na página inicial.<br>2. Visualizar as opções na página.<br>3. Clicar em "Entrar na Fila".<br>4. Em outro teste, clicar em "Fazer Pedido". | O sistema deve direcionar o usuário para a tela correspondente à opção escolhida (fila ou pedido).          | Fernanda      |
| **CT-03: Verificar visualização da posição na fila**                  | • RF-08: A aplicação deve permitir ao usuário verificar a posição de seu pedido em uma fila de espera online.                | Testar se o usuário visualiza corretamente sua posição na fila. | 1. Entrar na fila.<br>2. Preencher todos os dados necessários.<br>3. Confirmar em "Entrar na Fila.<br>4. Vizualizar a posição na fila.                                                          | A posição atual deve ser exibida com a posição e o tempo estimado.      | Fernanada     |
| **CT-04: Verificar fila prioritária**                   | • RF-04: A aplicação deve permitir que o usuário opte pela migração para uma fila prioritária através de uma taxa adicional. | Validar se o sistema permite upgrade para fila prioritária mediante pagamento.            | 1. Entrar na fila, preenchendo os dados necessários.<br>2. Marcar o checkbox "Deseja prioridade?".<br>3. Clicar em "Entrar na fila".<br>4. Confirmar pagamento da taxa adicional.    | O sistema deve processar o pagamento, e mostrar a posição do cliente na fila com prioridade. | Guilherme     |
| **CT-05: Verificar fazer pedido** | • RF-06: A aplicação deve permitir ao usuário realizar um pedido de refeição ao estabelecimento. | Validar se o usuário consegue criar um pedido. | 1. Acessar "Fazer Pedido".<br>2. Visualizar cardápio completo.<br>3. Selecionar itens desejados e adicionar no carrinho.<br>4. Adicionar nome do cliente.<br>5. Confirmar pedido.<br> 6. Realizar o pagamento. | O cardápio deve exibir todos os itens com nome e preços. No carrinho deve ser mostrado o valor total do pedido. O pedido deve ser registrado mensagem de confirmação. | Gulherme |

---

## Notificações

| Caso de teste | Requisitos associados | Objetivo do teste | Passos | Critérios de êxito | Responsável |
|---------------|-----------------------|-------------------|--------------|-------------------|-------------|
| **CT-06: Verificar notificações de fila e pedido pronto** | • RF-09: A aplicação deve enviar um alerta ao usuário quando sua vez na fila chegar ou seu pedido estiver pronto. | Validar se o sistema envia notificações nos momentos corretos. | 1. Entrar na fila online e aguardar.<br>2. Ou fazer um pedido e aguardar preparo.<br>3. Estabelecimento chama senha ou marca pedido como pronto.<br>4. Verificar recebimento de notificação. | O usuário deve receber notificação push ou no app quando sua vez chegar ou pedido estiver pronto. | Tatielle |

---

## Cardápio

| Caso de teste | Requisitos associados | Objetivo do teste | Passos | Critérios de êxito | Responsável |
|---------------|-----------------------|-------------------|--------------|-------------------|-------------|
| **CT-07: Verificar acesso ao cardápio** | • RF-05: A aplicação deve permitir ao usuário acesso ao cardápio do restaurante. | Validar se o cardápio é exibido corretamente com todos os itens e descrição. | 1. Acessar "Cardápio".<br>2. Visualizar cardápio completo.<br> | O cardápio deve exibir todos os itens com preços e descrição. | Taielle |

---

## Pagamento e Cupons

| Caso de teste | Requisitos associados | Objetivo do teste | Passos | Critérios de êxito | Responsável |
|---------------|-----------------------|-------------------|--------------|-------------------|-------------|
| **CT-08: Verificar seleção e processamento de pagamento** | • RF-10: A aplicação deve permitir ao usuário a escolha do meio de pagamento. | Testar se as formas de pagamento são exibidas e processadas corretamente. | 1. Entrar na fila com prioridade ou realizar um pedido.<br>2. Avançar para pagamento.<br>3. Visualizar opções (PIX, crédiot, débito).<br>4. Selecionar uma forma.<br>5. Confirmar pagamento. | Todas as formas de pagamento devem estar disponíveis e o processamento deve ser concluído com confirmação. | Ricardo |
| **CT-09: Verificar aplicação de cupom de desconto** | • RF-12: A aplicação deve permitir que o usuário utilize cupons de desconto. | Validar se cupons válidos são aplicados e inválidos rejeitados. | 1. Fazer um pedido.<br>2. No carrinho, inserir código de cupom.<br>3. Clicar em "Aplicar Cupom".<br>4. Verificar desconto ou mensagem de erro. | Cupons válidos devem aplicar desconto correto. Cupons inválidos/expirados devem exibir mensagem de erro. | Ricardo |

---

## Painel do Estabelecimento

| Caso de teste | Requisitos associados | Objetivo do teste | Passos | Critérios de êxito | Responsável |
|---------------|-----------------------|-------------------|--------------|-------------------|-------------|
| **CT-10: Verificar visualização de fila e pedidos** | • RF-13: A aplicação deve permitir que o estabelecimento acesse os pedidos realizados e a fila online para a entrada no restaurante. | Validar se o painel exibe corretamente fila e pedidos. | 1. Acessar painel do estabelecimento.<br>2. Visualizar aba "Fila".<br>3. Visualizar aba "Pedidos". | Ambas as seções devem exibir informações completas e atualizadas em tempo real. | Fernanda |
| **CT-11: Verificar alteração de status de pedido** | • RF-14: A aplicação deve permitir que o estabelecimento verifique e altere o status do cliente. | Testar se o estabelecimento consegue mudar status de pedidos e chamar senhas. | 1. Acessar painel de pedidos.<br>2. Selecionar um pedido.<br>3. Alterar status (Aguardando, Em Preparo e Pronto).<br>4. Ou limpar toda a fila ou pedidos. | O status deve ser atualizado, fila reorganizada e cliente notificado automaticamente. | Fernanda |

---

## Promoções (Estabelecimento)

| Caso de teste | Requisitos associados | Objetivo do teste | Passos | Critérios de êxito | Responsável |
|---------------|-----------------------|-------------------|--------------|-------------------|-------------|
| **CT-12: Verificar criação de promoções** | • RF-11: A aplicação deve permitir que o estabelecimento crie promoções. | Testar se o estabelecimento consegue criar e gerenciar promoções. | 1. Acessar painel do estabelecimento.<br>2. Navegar até "Promoções".<br>3. Preencher dados (nome, desconto, validade).<br>5. Salvar. | A promoção deve ser criada e exibida para os usuários durante o período de validade. | Guilherme |
