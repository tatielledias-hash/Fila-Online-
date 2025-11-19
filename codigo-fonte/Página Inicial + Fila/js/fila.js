// Declarações iniciais
const form = document.querySelector(".fila-form");
const mensagemBox = document.querySelector(".mensagem-fila");

// Local Storage para guardar o nome do cliente
let nomeDoClienteAtual = localStorage.getItem("clienteAtual") || null;

const tempoPorGrupo = 4;
let filaAtual = 0;

// Envio do formulário
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const prioridade = document.getElementById("prioridade").checked;
  const pessoas = parseInt(document.getElementById("pessoas").value, 10);

  if (!pessoas) {
    alert("Insira um número válido de pessoas.");
    return;
  }

  // Guarda o nome do cliente globalmente e no localStorage
  nomeDoClienteAtual = nome;
  localStorage.setItem("clienteAtual", nomeDoClienteAtual);

  // Simulação de posição e tempo
  let posicao = prioridade ? Math.floor(Math.random() * 2) + 1 : filaAtual + 1;
  filaAtual++;

  let gruposAntes = posicao - 1;
  let tempoEstimado = gruposAntes * tempoPorGrupo;

  if (pessoas >= 5) tempoEstimado += 8;
  else if (pessoas >= 3) tempoEstimado += 4;
  else tempoEstimado += 2;

  // Mostra card de confirmação
  const nomeSpan = document.getElementById("nome-cliente");
  const posicaoSpan = document.getElementById("posicao");
  const tempoSpan = document.getElementById("tempo");
  const prioridadeMsg = document.getElementById("prioridade-msg");

  nomeSpan.textContent = nome;
  posicaoSpan.textContent = posicao;
  tempoSpan.textContent = tempoEstimado;
  prioridadeMsg.style.display = prioridade ? "block" : "none";

  document.getElementById("card").style.display = "block";
  mensagemBox.classList.add("show");

  // Atualiza a fila no localStorage
  let fila = JSON.parse(localStorage.getItem("fila")) || [];
  const novoCliente = {
    nome,
    pessoas,
    prioridade,
    posicao: fila.length + 1,
    tempo: tempoEstimado,
  };

  fila.push(novoCliente);
  localStorage.setItem("fila", JSON.stringify(fila));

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
    // Mostra o popup
    const popup = document.getElementById("popupChamada");
    popup.style.display = "flex"; // exibe o modal

    // Esconde o card de confirmação
    cardConfirmacao.style.display = "none";

    // Fecha o popup ao clicar em OK
    const btnFechar = document.getElementById("btnFecharPopup");
    btnFechar.addEventListener("click", () => {
      popup.style.display = "none";
    });

    // Remove o cliente chamado do localStorage
    localStorage.removeItem("clienteChamado");
  }
}, 3000);
