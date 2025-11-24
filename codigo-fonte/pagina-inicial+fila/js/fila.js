const form = document.querySelector(".fila-form");
const mensagemBox = document.querySelector(".mensagem-fila");
const popupPagamento = document.getElementById("popupPagamento");
const formPagamento = document.getElementById("form-pagamento");
const btnPagar = document.getElementById("btnPagar");
const valorTotalPopup = document.getElementById("valor-total");

// Guarda o nome do cliente atual
let nomeDoClienteAtual = localStorage.getItem("clienteAtual") || null;

const tempoPorGrupo = 4;
const taxaPrioridade = 10.0;

let dadosCliente = null;

// Envio do formulário
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const pessoas = parseInt(document.getElementById("pessoas").value, 10);
  const prioridade = document.getElementById("prioridade").checked;

  if (!nome || !pessoas) {
    alert("Por favor, preencha todos os campos corretamente.");
    return;
  }

  // Se prioridade estiver marcada, abre o popup de pagamento
  if (prioridade) {
    dadosCliente = {
      nome: nome,
      pessoas: pessoas,
      prioridade: prioridade,
    };

    valorTotalPopup.textContent = taxaPrioridade.toFixed(2).replace(".", ",");

    popupPagamento.style.display = "flex";
  } else {
    adicionarNaFila(nome, pessoas, prioridade);
  }
});

// Clicar em oagar
btnPagar.addEventListener("click", function (event) {
  event.preventDefault();

  const pagamentoSelecionado = formPagamento.querySelector(
    'input[name="pagamento"]:checked'
  );

  if (!pagamentoSelecionado) {
    alert(
      "Por favor, selecione uma forma de pagamento (PIX, CRÉDITO ou DÉBITO)."
    );
    return;
  }

  const tipoPagamento = pagamentoSelecionado.value.toUpperCase();

  alert(
    `Pagamento de R$ ${taxaPrioridade
      .toFixed(2)
      .replace(".", ",")} via ${tipoPagamento} realizado com sucesso!`
  );

  popupPagamento.style.display = "none";

  if (dadosCliente) {
    adicionarNaFila(
      dadosCliente.nome,
      dadosCliente.pessoas,
      dadosCliente.prioridade
    );
    dadosCliente = null;
  }

  formPagamento.reset();
});

// Salvar cliente na fila
function adicionarNaFila(nome, pessoas, prioridade) {
  nomeDoClienteAtual = nome;
  localStorage.setItem("clienteAtual", nomeDoClienteAtual);

  let fila = JSON.parse(localStorage.getItem("fila")) || [];

  if (fila === null) {
    fila = [];
  }

  let posicao = 0;

  if (prioridade === true) {
    posicao = 1;
  } else {
    posicao = fila.length + 1;
  }

  let gruposAntes = posicao - 1;
  let tempoEstimado = gruposAntes * tempoPorGrupo;

  if (pessoas >= 5) tempoEstimado += 8;
  else if (pessoas >= 3) tempoEstimado += 4;
  else tempoEstimado += 2;

  const novoCliente = {
    nome,
    pessoas,
    prioridade,
    posicao,
    tempo: tempoEstimado,
    pagou: prioridade,
  };

  if (prioridade) {
    fila.unshift(novoCliente);
  } else {
    fila.push(novoCliente);
  }

  fila.forEach((c, i) => {
    c.posicao = i + 1;

    let gruposAntes = i;
    let novoTempo = gruposAntes * tempoPorGrupo;

    if (c.pessoas >= 5) novoTempo += 8;
    else if (c.pessoas >= 3) novoTempo += 4;
    else novoTempo += 2;

    c.tempo = novoTempo;
  });

  localStorage.setItem("fila", JSON.stringify(fila));

  const nomeSpan = document.getElementById("nome-cliente");
  const posicaoSpan = document.getElementById("posicao");
  const tempoSpan = document.getElementById("tempo");
  const prioridadeMsg = document.getElementById("prioridade-msg");

  nomeSpan.textContent = nome;
  posicaoSpan.textContent = novoCliente.posicao;
  tempoSpan.textContent = novoCliente.tempo;

  if (prioridade === true) {
    prioridadeMsg.style.display = "block";
  } else {
    prioridadeMsg.style.display = "none";
  }

  document.getElementById("card").style.display = "block";
  mensagemBox.classList.add("show");

  form.reset();
}

// Ver se o cliente foi chamado
setInterval(() => {
  const cardConfirmacao = document.getElementById("card");
  const chamado = JSON.parse(localStorage.getItem("clienteChamado"));

  if (
    chamado &&
    nomeDoClienteAtual &&
    chamado.nome.trim().toLowerCase() ===
      nomeDoClienteAtual.trim().toLowerCase()
  ) {
    const popup = document.getElementById("popupChamada");
    popup.style.display = "flex"; // exibe o modal

    cardConfirmacao.style.display = "none";

    const btnFechar = document.getElementById("btnFecharPopup");
    btnFechar.addEventListener("click", () => {
      popup.style.display = "none";

      nomeDoClienteAtual = null;
      localStorage.removeItem("clienteAtual");
    });

    localStorage.removeItem("clienteChamado");
  }
}, 2000);
