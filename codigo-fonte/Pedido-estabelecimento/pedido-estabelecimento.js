// ========== SELETORES PRINCIPAIS ==========
const listaPedidos = document.getElementById("lista-pedidos");
const linhaPedido = document.querySelector(".linha-pedido");
const semPedidos = document.getElementById("sem-pedidos");
const btnAtualizar = document.getElementById("btnAtualizar");
const btnLimpar = document.getElementById("btnLimpar");

// Carrega os pedidos do localStorage
let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

function renderizarPedidos() {
  // Remove todas as linhas renderizadas antigas
  document.querySelectorAll(".linha-pedido.renderizada").forEach((linha) => linha.remove());
  // Mostra ou esconde o aviso de "sem pedidos"
  if (pedidos.length === 0) {
    semPedidos.style.display = "block";
  } else {
    semPedidos.style.display = "none";
  }

  // Cria uma linha na tabela para cada pedido
  pedidos.forEach((pedido, index) => {

    const novaLinha = linhaPedido.cloneNode(true);
    
    novaLinha.style.display = "table-row";
    novaLinha.classList.add("renderizada");
    // Preenche as colunas
    novaLinha.querySelector(".td-cliente").textContent = pedido.cliente;
    // Lista de itens do pedido
    const ulItens = novaLinha.querySelector(".lista-itens ul");
    ulItens.innerHTML = "";
    pedido.itens.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.qtd}x ${item.nome}`;
      ulItens.appendChild(li);
    });

    // Prioridade
    // novaLinha.querySelector(".td-prioridade").textContent = pedido.prioridade ? "⚡ Sim" : "Não";

    if (pedido.prioridade) {
        novaLinha.querySelector(".td-prioridade").textContent = "⚡ Sim";
    } else {
        novaLinha.querySelector(".td-prioridade").textContent = "Não";
    }

    // Total
    novaLinha.querySelector(".td-total").textContent = `R$ ${pedido.total.toFixed(2).replace(".", ",")}`;

    // Status (select)
    const selectStatus = novaLinha.querySelector(".select-status");
    selectStatus.value = pedido.status || "aguardando";
    selectStatus.classList.add(pedido.status || "aguardando");

    // Evento de mudança de status
    selectStatus.addEventListener("change", (e) => {
      atualizarStatus(index, e.target.value);
      // Atualizar classe do select
      selectStatus.classList.remove("aguardando", "em-preparo", "pronto");
      selectStatus.classList.add(e.target.value);
    });
    
    // Adiciona a linha à tabela
    listaPedidos.appendChild(novaLinha);
  });
}
// ========== ATUALIZAR STATUS ==========
function atualizarStatus(index, novoStatus) {
  pedidos[index].status = novoStatus;
  // Se o status for "pronto", notificar o cliente e remover da lista
  if (novoStatus === "pronto") {
    const pedidoPronto = pedidos[index];
    pedidoPronto.notificarCliente = true;
    // Salva o pedido pronto em uma chave separada para o cliente detectar
    localStorage.setItem("pedidoPronto", JSON.stringify(pedidoPronto));
    // Remove o pedido da lista do estabelecimento
    pedidos.splice(index, 1);
    atualizarLocalStorage();
    renderizarPedidos();
    return;
  }
  atualizarLocalStorage();
}
// ========== ATUALIZAR LOCALSTORAGE ==========
function atualizarLocalStorage() {
  localStorage.setItem("pedidos", JSON.stringify(pedidos));
}
// ========== BOTÃO ATUALIZAR ==========
btnAtualizar.addEventListener("click", () => {
  pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
  renderizarPedidos();
});
// ========== BOTÃO LIMPAR TUDO ==========
btnLimpar.addEventListener("click", () => {
  if (confirm("Deseja limpar todos os pedidos?")) {
    pedidos = [];
    atualizarLocalStorage();
    renderizarPedidos();
  }
});
// SINCRONIZAÇÃO AUTOMÁTICA (A CADA 3 SEGUNDOS)
setInterval(() => {
  const novosPedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
  if (JSON.stringify(novosPedidos) !== JSON.stringify(pedidos)) {
    pedidos = novosPedidos;
    renderizarPedidos();
  }
}, 3000);
// ========== INICIALIZAÇÃO ==========
renderizarPedidos();