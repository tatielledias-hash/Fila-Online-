const listaPedidos = document.getElementById("lista-pedidos");
const linhaPedido = document.querySelector(".linha-pedido");
const semPedidos = document.getElementById("sem-pedidos");
const btnAtualizar = document.getElementById("btnAtualizar");
const btnLimpar = document.getElementById("btnLimpar");

let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

function renderizarPedidos() {
  document
    .querySelectorAll(".linha-pedido.renderizada")
    .forEach((linha) => linha.remove());

  if (pedidos.length === 0) {
    semPedidos.style.display = "block";
  } else {
    semPedidos.style.display = "none";
  }

  pedidos.forEach(function (pedido, index) {
    const novaLinha = linhaPedido.cloneNode(true);

    novaLinha.style.display = "table-row";
    novaLinha.classList.add("renderizada");

    novaLinha.querySelector(".td-cliente").textContent = pedido.cliente;

    const ulItens = novaLinha.querySelector(".lista-itens ul");
    ulItens.innerHTML = "";
    pedido.itens.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = `${item.qtd}x ${item.nome}`;
      ulItens.appendChild(li);
    });

    novaLinha.querySelector(".td-prioridade").textContent = pedido.prioridade
      ? "⚡ Sim"
      : "Não";

    novaLinha.querySelector(".td-total").textContent =
      "R$ " + pedido.total.toFixed(2).replace(".", ",");

    const selectStatus = novaLinha.querySelector(".select-status");
    selectStatus.value = pedido.status || "aguardando";

    selectStatus.classList.remove("aguardando", "em-preparo", "pronto");
    selectStatus.classList.add(selectStatus.value);

    selectStatus.addEventListener("change", function (e) {
      atualizarStatus(index, e.target.value);

      selectStatus.classList.remove("aguardando", "em-preparo", "pronto");
      selectStatus.classList.add(e.target.value);
    });

    listaPedidos.appendChild(novaLinha);
  });
}

function atualizarStatus(index, novoStatus) {
  pedidos[index].status = novoStatus;

  if (novoStatus === "pronto") {
    const pedidoPronto = pedidos[index];
    pedidoPronto.notificarCliente = true;

    const listaProntos =
      JSON.parse(localStorage.getItem("pedidosProntos")) || [];
    listaProntos.push(pedidoPronto);
    localStorage.setItem("pedidosProntos", JSON.stringify(listaProntos));

    localStorage.setItem("pedidoPronto", JSON.stringify(pedidoPronto));

    pedidos.splice(index, 1);

    atualizarLocalStorage();
    renderizarPedidos();
    return;
  }

  atualizarLocalStorage();
}

function atualizarLocalStorage() {
  localStorage.setItem("pedidos", JSON.stringify(pedidos));
}

// BOTÃO ATUALIZAR
btnAtualizar.addEventListener("click", function () {
  pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
  renderizarPedidos();
});

//  BOTÃO LIMPAR
btnLimpar.addEventListener("click", function () {
  if (confirm("Deseja limpar todos os pedidos?")) {
    pedidos = [];
    localStorage.setItem("pedidosProntos", JSON.stringify([]));
    atualizarLocalStorage();
    renderizarPedidos();
  }
});

setInterval(function () {
  const novosPedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
  if (JSON.stringify(novosPedidos) !== JSON.stringify(pedidos)) {
    pedidos = novosPedidos;
    renderizarPedidos();
  }
}, 2000);

renderizarPedidos();