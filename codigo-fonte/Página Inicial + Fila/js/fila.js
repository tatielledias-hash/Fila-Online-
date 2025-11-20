const form = document.querySelector(".fila-form");
const mensagemBox = document.querySelector(".mensagem-fila");

// Guarda o nome do cliente atual
let nomeDoClienteAtual = localStorage.getItem("clienteAtual") || null;

const tempoPorGrupo = 4;
let filaAtual = 0;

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

  // Guarda o nome do cliente globalmente e no localStorage
  nomeDoClienteAtual = nome;
  localStorage.setItem("clienteAtual", nomeDoClienteAtual);

  // Recupera a fila existente
  let fila = JSON.parse(localStorage.getItem("fila")) || [];

  // Simulação da posição — a real será ajustada após a inserção
  let posicao = prioridade ? 1 : fila.length + 1;

  // Calcula o tempo estimado inicial
  let gruposAntes = posicao - 1;
  let tempoEstimado = gruposAntes * tempoPorGrupo;

  if (pessoas >= 5) tempoEstimado += 8;
  else if (pessoas >= 3) tempoEstimado += 4;
  else tempoEstimado += 2;

  // Cria o novo cliente
  const novoCliente = {
    nome,
    pessoas,
    prioridade,
    posicao,
    tempo: tempoEstimado,
  };

  // Adiciona o cliente na posição certa
  if (prioridade) {
    fila.unshift(novoCliente); // prioridade vai pro topo da fila
  } else {
    fila.push(novoCliente); // normal vai pro final da fila
  }

  // Atualiza posições e tempos estimados
  fila.forEach((c, i) => {
    c.posicao = i + 1;

    // recalcula o tempo com base na nova posição
    let gruposAntes = i;
    let novoTempo = gruposAntes * tempoPorGrupo;

    if (c.pessoas >= 5) novoTempo += 8;
    else if (c.pessoas >= 3) novoTempo += 4;
    else novoTempo += 2;

    c.tempo = novoTempo;
  });

  // Salva fila atualizada
  localStorage.setItem("fila", JSON.stringify(fila));

  // Exibe o card de confirmação
  const nomeSpan = document.getElementById("nome-cliente");
  const posicaoSpan = document.getElementById("posicao");
  const tempoSpan = document.getElementById("tempo");
  const prioridadeMsg = document.getElementById("prioridade-msg");

  nomeSpan.textContent = nome;
  posicaoSpan.textContent = novoCliente.posicao;
  tempoSpan.textContent = novoCliente.tempo;
  prioridadeMsg.style.display = prioridade ? "block" : "none";

  document.getElementById("card").style.display = "block";
  mensagemBox.classList.add("show");

  form.reset();
});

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

    // Fecha o popup ao clicar em OK
    const btnFechar = document.getElementById("btnFecharPopup");
    btnFechar.addEventListener("click", () => {
      popup.style.display = "none";
    });

    // Remove o cliente chamado do localStorage
    localStorage.removeItem("clienteChamado");
  }
}, 2000);
