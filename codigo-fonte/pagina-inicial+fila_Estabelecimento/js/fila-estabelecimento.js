//  Seletores principais
const nomesFila = document.getElementById("nomes-fila");
const linhaCliente = document.querySelector(".linha-cliente");
const semClientes = document.getElementById("sem-clientes");
const btnAtualizar = document.getElementById("btnAtualizar");
const btnLimpar = document.getElementById("btnLimpar");

// Carrega a fila salva no localStorage (ou cria uma lista vazia)
let fila = JSON.parse(localStorage.getItem("fila")) || [];

//  Função principal: renderiza a tabela
function renderizarFila() {
  // Remove todas as linhas renderizadas antigas
  document
    .querySelectorAll(".linha-cliente.renderizada")
    .forEach((linha) => linha.remove());

  // Mostra ou esconde o aviso de "sem clientes"
  if (fila.length === 0) {
    semClientes.style.display = "table-row";
  } else {
    semClientes.style.display = "none";
  }

  // Cria uma linha na tabela para cada cliente da fila
  fila.forEach((cliente, posição) => {
    const novaLinha = linhaCliente.cloneNode(true);
    novaLinha.style.display = "table-row";
    novaLinha.classList.add("renderizada");

    // Preenche as colunas
    novaLinha.querySelector(".td-nome").textContent = cliente.nome;
    novaLinha.querySelector(".td-pessoas").textContent = cliente.pessoas;
    novaLinha.querySelector(".td-prioridade").textContent = cliente.prioridade
      ? "⚡ Sim"
      : "Não";
    novaLinha.querySelector(".td-posicao").textContent = cliente.posicao;
    novaLinha.querySelector(".td-tempo").textContent = `${cliente.tempo} min`;

    // Adiciona eventos aos botões
    novaLinha
      .querySelector(".btn-chamar")
      .addEventListener("click", () => chamarCliente(posição));
    novaLinha
      .querySelector(".btn-remover")
      .addEventListener("click", () => removerCliente(posição));

    // Adiciona a linha à tabela
    nomesFila.appendChild(novaLinha);
  });
}

// Funções auxiliares
function atualizarPosicoes() {
  // Atualiza a numeração de posição dos clientes
  fila.forEach((cliente, i) => {
    cliente.posicao = i + 1;
  });
}

function atualizarLocalStorage() {
  // Salva a fila atualizada no localStorage
  localStorage.setItem("fila", JSON.stringify(fila));
}

// Ações dos botões
function chamarCliente(posição) {
  const cliente = fila[posição];
  alert(`Chamando ${cliente.nome}! 🍽️`);

  // Envia aviso pro cliente
  localStorage.setItem("clienteChamado", JSON.stringify(cliente));

  // Remove da fila
  fila.splice(posição, 1);

  // Atualiza posições e storage
  atualizarPosicoes();
  atualizarLocalStorage();

  // Envia aviso pro cliente (para o outro JS detectar)
  localStorage.setItem("clienteChamado", JSON.stringify(cliente));

  // Ssoma +1 cliente no dashboard
  localStorage.setItem("incrementarAtendidos", Date.now());

  // Atualiza a tabela
  renderizarFila();
}

function removerCliente(posição) {
  const cliente = fila[posição];
  if (confirm(`Remover ${cliente.nome} da fila?`)) {
    fila.splice(posição, 1);
    atualizarPosicoes();
    atualizarLocalStorage();
    renderizarFila();
  }
}

btnAtualizar.addEventListener("click", () => {
  fila = JSON.parse(localStorage.getItem("fila")) || [];
  renderizarFila();
});

btnLimpar.addEventListener("click", () => {
  if (confirm("Deseja limpar toda a fila?")) {
    fila = [];
    atualizarLocalStorage();
    renderizarFila();
  }
});

//  Sincronização automática
setInterval(() => {
  const novaFila = JSON.parse(localStorage.getItem("fila")) || [];
  if (JSON.stringify(novaFila) !== JSON.stringify(fila)) {
    fila = novaFila;
    renderizarFila();
  }
}, 3000);

//  Inicialização
renderizarFila();
