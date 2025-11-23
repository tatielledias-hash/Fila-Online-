// FILA DE CLIENTES
function filaDashboard() {
  const fila = JSON.parse(localStorage.getItem("fila")) || [];

  const clientesFila = document.querySelector(".card:nth-child(1) .number");
  const tempoMedio = document.querySelector(".card:nth-child(2) .number");

  clientesFila.textContent = fila.length;

  if (fila.length === 0) {
    tempoMedio.textContent = "0 min";
  } else {
    let somaTempos = 0;
    fila.forEach(function (cliente) {
      somaTempos = somaTempos + cliente.tempo;
    });

    // Calcula a média
    const media = Math.round(somaTempos / fila.length);
    tempoMedio.textContent = media + " min";
  }
}

// PEDIDOS - EM ANDAMENTO E PRONTOS
function pedidosDashboard() {
  const pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

  const pedidosProntosLista =
    JSON.parse(localStorage.getItem("pedidosProntos")) || [];

  const pedidosAndamento = document.querySelector(".card:nth-child(3) .number");
  const pedidosProntos = document.querySelector(".card:nth-child(4) .number");

  let contadorAndamento = 0;
  pedidos.forEach(function (pedido) {
    if (pedido.status === "aguardando" || pedido.status === "em-preparo") {
      contadorAndamento = contadorAndamento + 1;
    }
  });

  const contadorProntos = pedidosProntosLista.length;

  pedidosAndamento.textContent = contadorAndamento;
  pedidosProntos.textContent = contadorProntos;
}

// CUPONS DE DESCONTO
function getCupons() {
  const cupons = localStorage.getItem("cupons");

  if (cupons) {
    return JSON.parse(cupons);
  } else {
    return [];
  }
}

function saveCupons(cupons) {
  localStorage.setItem("cupons", JSON.stringify(cupons));
}

function excluirCupom(id) {
  const confirmacao = confirm("Tem certeza que deseja excluir este cupom?");

  if (confirmacao) {
    const cupons = getCupons();

    const novosCupons = cupons.filter(function (cupom) {
      return cupom.id !== id;
    });

    saveCupons(novosCupons);

    renderizarCupons();
  }
}

function renderizarCupons() {
  const cupons = getCupons();

  const promoList = document.querySelector(".promo-list");

  const hoje = new Date();

  const cuponsAtivos = cupons.filter(function (cupom) {
    const validade = new Date(cupom.validade + "T23:59:59");
    return cupom.ativo && hoje <= validade;
  });

  promoList.innerHTML = "";

  if (cuponsAtivos.length === 0) {
    promoList.innerHTML =
      '<div class="promo-card">' +
      "<h4>Nenhum cupom ativo</h4>" +
      "<p>Crie um novo cupom para aparecer aqui</p>" +
      "</div>";
    return;
  }

  cuponsAtivos.forEach(function (cupom) {
    const data = new Date(cupom.validade + "T00:00:00");
    const dataFormatada = data.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
    });

    const card = document.createElement("div");
    card.className = "promo-card";

    card.innerHTML =
      '<div class="promo-content">' +
      "<h4>" +
      cupom.codigo +
      "</h4>" +
      "<p>-" +
      cupom.desconto +
      "% até " +
      dataFormatada +
      "</p>" +
      "</div>" +
      '<button class="btn-excluir" onclick="excluirCupom(\'' +
      cupom.id +
      '\')" title="Excluir cupom">' +
      '<i class="fa-solid fa-trash"></i>' +
      "</button>";

    promoList.appendChild(card);
  });
}

function atualizarDashboard() {
  filaDashboard();
  pedidosDashboard();
  renderizarCupons();
}

atualizarDashboard();

setInterval(atualizarDashboard, 2000);
