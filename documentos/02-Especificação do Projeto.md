# Especificação do Projeto

## Perfis de Usuários


<table>
<tbody>
<tr align=center>
<th colspan="2">Estudante Universitário </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Lucas é um estudante universitário de 22 anos, que costuma almoçar rapidamente entre suas aulas. Ele está sempre com o tempo apertado e prefere soluções digitais que possam ajudá-lo a ganhar tempo. </td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td>
  <ul>
    <li>Reduzir o tempo gasto em fila;</li>
    <li>Ter a opção de fazer o pedido ou de entrar na fila de forma digital;</li>
    <li>Agilidade no atendimento, especialmente em horários de pico;</li>
  </ul>
</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr align=center>  
<th colspan="2">Casal  </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Ana e João têm 28 anos e gostam de sair para jantar no final de semana. Eles preferem um atendimento rápido e prático, valorizando a tecnologia para facilitar sua experiência no restaurante.</td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td> 
  <ul>
    <li>Evitar longas esperas e filas físicas;</li>
    <li>Acesso fácil a informações sobre o tempo de espera;</li>
    <li>Apreciam um ambiente confortável e eficiente onde o foco seja a experiência;</li>
  </ul>
</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr align=center>
<th colspan="2">Empresário no ramo de restaurantes </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Carlos, 45 anos, é dono de uma rede de restaurantes. Ele busca constantemente formas de melhorar a operação do seu estabelecimento, principalmente em termos de eficiência e organização para seus clientes.</td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td> 
  <ul>
    <li>Melhorar o controle e organização do fluxo de clientes;</li>
    <li>Otimizar o tempo de atendimento e reduzir a sobrecarga dos atendentes;</li>
    <li>Utilizar tecnologia para agilizar processos e aumentar a competitividade do negócio;</li>
  </ul>
</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr align=center>
<th colspan="2">Turista </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Gisa, 30 anos, é uma turista que viaja com amigos e está em uma cidade nova. Ela procura restaurantes com boa comida e um atendimento rápido, já que seu tempo na cidade é limitado.</td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td> 
<ul>
<li>Evitar longas filas físicas para aproveitar mais o tempo livre;</li>
<li>Precisa de informações rápidas sobre o tempo de espera e disponibilidade de mesas;</li>
<li>Deseja praticidade ao agendar e retirar seu pedido, já que seu tempo é curto para ir para o seu próximo ponto turístico;</li>
 </ul>
</td>
</tr>
</tbody>
</table>

  
## Histórias de Usuários



|EU COMO... `QUEM`   | QUERO/PRECISO ... `O QUE` |PARA ... `PORQUE`                 |
|--------------------|---------------------------|----------------------------------|
| Estudante universitário (Lucas)               | Fazer o pedido pelo celular e receber notificações quando o pedido estiver pronto.                      | Reduzir o tempo gasto em filas, ganhar agilidade e conseguir almoçar mesmo em horários de pico.                              |
| Casal (Ana e João)                |Entrar na fila do restaurante digitalmente e consultar, facilmente, o tempo de espera antes de chegar.                       | Garantir uma experiência mais confortável e sem estresse com espera.                              |
|  Empresário (Carlos)                  | Ter um sistema para organizar o fluxo de clientes, pedidos e filas e implementar uma solução digital integrada ao atendimento.                          | Agilizar processos e oferecer melhor experiência ao cliente, melhorar a eficiência operacional do restaurante e reduzir sobrecarga da equipe.                                |
|  Turista (Gisa)                  | Um sistema para facilitar a compra e retirada de refeições.                          | Minimizar no deslcamento entre os pontos turiscos em que ela quer visitar.                                |


## Requisitos do Projeto


### Requisitos Funcionais



|ID    | Descrição                | Prioridade |
|-------|---------------------------------|----|
| RF-01 |  A aplicação deve permitir cadastrar uma conta.                    | Alta  | 
| RF-02 |  A aplicação deve permitir fazer o login em sua conta.                    |  Alta  |
| RF-03 |  A aplicação deve permitir ao usuário escolher entre entrar na fila online ou fazer um pedido e retirar no local.                    | Alta   |
| RF-04 |  A aplicação deve permitir que o usuário opte pela migração para uma fila prioritária através de uma taxa adicional.                   | Alta   |
| RF-05 |  A aplicação deve permitir ao usuário acesso ao cardápio do restaurante.                    | Alta   |
| RF-06 |  A aplicação deve permitir ao usuário realizar um pedido de refeição ao estabelecimento.                    | Alta   |
| RF-07 |  A aplicação deve permitir ao estabelecimento aceitar ou rejeitar o pedido.                    | Alta   |
| RF-08 |  A aplicação deve permitir ao usuário verificar a posição de seu pedido em uma fila de espera online.                    | Alta   |
| RF-09 |  A aplicação deve enviar um alerta ao usuário quando sua vez na fila chegar ou seu pedido estiver pronto.                    | Alta   |
| RF-10 |  A aplicação deve permitir ao usuário a escolha do meio de pagamento.                    |Alta  |
| RF-11 |  A aplicação deve permitir que o estabelecimento crie promoções.                    |  Média   |
| RF-12 |  A aplicação deve permitir que o usuário utilize cupons de desconto.                    |  Média |
| RF-13 |  A aplicação deve permitir que o estabelecimento acesse os pedidos realizados e a fila online para a entrada no restaurante.                    |  Média   |
| RF-14 | A aplicação deve permitir que o estabelecimento verifique e altere o status do cliente.                    |  Alta   |

**Prioridade: Alta / Média / Baixa. 

### Requisitos não Funcionais



|ID      | Descrição               |Prioridade |
|--------|-------------------------|----|
| RNF-01  |  A aplicação deve ser compatível com os principais navegadores do mercado: Google Chrome, Firefox e Microsoft Edge.                    | Alta   | 
| RNF-02 |  O sistema deve garantir a segurança dos dados do usuário.                   | Alta   | 
| RNF-03 |  O sistema deve ser capaz de escalar para suportar um grande número de usuários simultâneos sem perda significativa de desempenho.         | Alta   |
| RNF-04 |  O sistema deve ter disponibilidade de 99,9%, com um plano de recuperação de falhas que garanta a continuidade do serviço.                | Alta   |
| RNF-05 |  A aplicação deverá ter um design responsivo permitindo a visualização em diferentes dispositivos.                          | Alta   |
| RNF-06 |  A aplicação deve ser publicada em um ambiente acessível público na Internet.                                  | Alta   |
| RNF-07 |  As operações do sistema, como cadastros e geração de relatórios, devem ser processadas em no máximo 5 segundos.                  | Alta   |
| RNF-08 |  O sistema deve suportar diferentes perfis de usuário, permitindo personalização de acordo com as necessidades individuais.                  | Alta   |

**Prioridade: Alta / Média / Baixa. 

