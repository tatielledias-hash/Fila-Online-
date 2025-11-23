function filaDashboard() {
  const fila = JSON.parse(localStorage.getItem("fila")) || [];

  const clientesFila = document.querySelector(".card:nth-child(1) .number");
  const tempoMedio = document.querySelector(".card:nth-child(2) .number");

  clientesFila.textContent = fila.length;

  if (fila.length === 0) {
    tempoMedio.textContent = "0 min";
  } else {
    const somaTempos = fila.reduce(
      (total, cliente) => total + cliente.tempo,
      0
    );
    const media = Math.round(somaTempos / fila.length);
    tempoMedio.textContent = `${media} min`;
  }
}
// Atualiza ao abrir a página
filaDashboard();

setInterval(filaDashboard, 2000);

// CUPOM DE DESCONTO

function getCupons() {
  const cupons = localStorage.getItem("cupons");
  return cupons ? JSON.parse(cupons) : [];
}

function saveCupons(cupons) {
  localStorage.setItem("cupons", JSON.stringify(cupons));
}

function excluirCupom(id) {
  if (confirm("Tem certeza que deseja excluir este cupom?")) {
    const cupons = getCupons();
    const novosCupons = cupons.filter((c) => c.id !== id);
    saveCupons(novosCupons);
    renderizarCupons();
  }
}

function renderizarCupons() {
  const cupons = getCupons();
  const promoList = document.querySelector(".promo-list");

  // Filtrar apenas cupons ativos e não expirados
  const hoje = new Date();
  const cuponsAtivos = cupons.filter((cupom) => {
    const validade = new Date(cupom.validade + "T23:59:59");
    return cupom.ativo && hoje <= validade;
  });

  // Limpar lista atual
  promoList.innerHTML = "";

  // Se não houver cupons, mostrar mensagem
  if (cuponsAtivos.length === 0) {
    promoList.innerHTML = `
      <div class="promo-card">
        <h4>Nenhum cupom ativo</h4>
        <p>Crie um novo cupom para aparecer aqui</p>
      </div>
    `;
    return;
  }

  // Renderizar cada cupom
  cuponsAtivos.forEach((cupom) => {
    // Formatar data para exibição (DD/MM)
    const data = new Date(cupom.validade + "T00:00:00");
    const dataFormatada = data.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
    });

    const card = document.createElement("div");
    card.className = "promo-card";
    card.innerHTML = `
      <div class="promo-content">
        <h4>${cupom.codigo}</h4>
        <p>-${cupom.desconto}% até ${dataFormatada}</p>
      </div>
      <button class="btn-excluir" onclick="excluirCupom('${cupom.id}')" title="Excluir cupom">
        <i class="fa-solid fa-trash"></i>
      </button>
    `;

    promoList.appendChild(card);
  });
}

// Executar ao carregar a página
renderizarCupons();

// Atualizar a cada 2 segundos
setInterval(renderizarCupons, 2000);
