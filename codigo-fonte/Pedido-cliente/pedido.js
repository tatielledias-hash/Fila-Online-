const precos = {
  "Spaghetti alla Carbonara": 18.9,
  "Lasanha alla Bolognese": 22.0,
  "Risoto ai Funghi": 29.9,
  "Penne all'Arrabbiata": 16.5,
  "Pizza Margherita": 15.9,
  "Pizza Quattro Gormaggi": 18.0,
  "Pizza Prosciutto e Funghi": 19.0,
  "Pizza Diavlo": 18.0,
  "Vinho Tinto da Casa": 15.0,
  "Aperol Spritz": 12.0,
  "Cerveja":10.0,
  "Suco Natural de Laranja": 6.0,
  Água: 4.0,
  Refrigerante: 6.0,
  Tiramisù: 10.0,
  "Panna Cotta": 9.0,
  "Cannoli Siciliani": 11.0,
};

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

let meuPedidoId = localStorage.getItem("meuPedidoId") || null;

const lista = document.querySelector(".lista-pedido");
const totalEl = document.querySelector(".total strong");
const template = document.getElementById("template-item-carrinho");

let cupomAplicado = null;
const inputCupom = document.getElementById("cupom");
const btnAplicarCupom = document.querySelector(".cupom-input button");

const btnPedido = document.getElementById("btnFechar");
const popupPagamento = document.getElementById("popupPagamento");
const pagRealizado = document.getElementById("pagRealizado");
const btnPagar = document.getElementById("btnPagar");
const popupPedidoPronto = document.getElementById("popupPedidoPronto");
const btnFecharPedidoPronto = document.getElementById("btnFecharPedidoPronto");

//PRIORIDADE
const checkboxPrioridade = document.getElementById("prioridade");
const valorTaxaPrioridade = 10.0;

checkboxPrioridade.addEventListener("change", function() {
  atualizarCarrinho();
});

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function adicionarAoCarrinho(nome, preco) {
  const itemExistente = carrinho.find(function (produto) {
    return produto.nome === nome;
  });

  if (itemExistente) {
    itemExistente.qtd = itemExistente.qtd + 1;
  } else {
    const novoItem = {
      nome: nome,
      preco: preco,
      qtd: 1,
    };
    carrinho.push(novoItem);
  }

  salvarCarrinho();
  atualizarCarrinho();
}

function removerItem(nome) {
  carrinho = carrinho.filter(function (produto) {
    return produto.nome !== nome;
  });

  salvarCarrinho();
  atualizarCarrinho();
}

function alterarQuantidade(nome, acao) {
  const item = carrinho.find(function (produto) {
    return produto.nome === nome;
  });

  if (!item) return;

  if (acao === "mais") item.qtd++;
  if (acao === "menos") item.qtd--;

  if (item.qtd <= 0) {
    removerItem(nome);
    return;
  }

  salvarCarrinho();
  atualizarCarrinho();
}

// CUPOM
function buscarCupom(codigo) {
  const cupons = JSON.parse(localStorage.getItem("cupons")) || [];

  const cupomEncontrado = cupons.find(function (cupom) {
    return cupom.codigo.toUpperCase() === codigo.toUpperCase();
  });

  if (!cupomEncontrado) {
    return {
      valido: false,
      mensagem: "Cupom não encontrado",
    };
  }

  if (!cupomEncontrado.ativo) {
    return {
      valido: false,
      mensagem: "Este cupom está inativo",
    };
  }

  const hoje = new Date();
  const dataValidade = new Date(cupomEncontrado.validade + "T23:59:59");

  if (hoje > dataValidade) {
    return {
      valido: false,
      mensagem: "Este cupom expirou",
    };
  }

  return {
    valido: true,
    codigo: cupomEncontrado.codigo,
    desconto: cupomEncontrado.desconto,
  };
}

function aplicarCupom() {
  const codigo = inputCupom.value.trim();
  if (!codigo) {
    alert("Digite um código de cupom");
    return;
  }

  const resultado = buscarCupom(codigo);

  if (resultado.valido) {
    cupomAplicado = {
      codigo: resultado.codigo,
      desconto: resultado.desconto,
    };

    alert(
      "Cupom " +
        resultado.codigo +
        " aplicado! " +
        resultado.desconto +
        "% de desconto"
    );

    inputCupom.disabled = true;
    btnAplicarCupom.textContent = "Aplicado ✓";
    btnAplicarCupom.disabled = true;

    atualizarCarrinho();
  } else {
    alert(resultado.mensagem);
  }
}

function resetarCupom() {
  cupomAplicado = null;
  inputCupom.value = "";
  inputCupom.disabled = false;
  btnAplicarCupom.textContent = "Aplicar";
  btnAplicarCupom.disabled = false;
}

function atualizarCarrinho() {
  lista.innerHTML = "";

  carrinho.forEach(function (item) {
    const clone = template.content.cloneNode(true);

    clone.querySelector(".nome").textContent = item.nome;
    clone.querySelector(".preco").textContent =
      "R$ " + item.preco.toFixed(2).replace(".", ",");
    clone.querySelector(".qtd").textContent = item.qtd;

    const btnMais = clone.querySelector(".mais");
    const btnMenos = clone.querySelector(".menos");
    const btnRemover = clone.querySelector(".remover");

    btnMais.addEventListener("click", function () {
      alterarQuantidade(item.nome, "mais");
    });

    btnMenos.addEventListener("click", function () {
      alterarQuantidade(item.nome, "menos");
    });

    btnRemover.addEventListener("click", function () {
      removerItem(item.nome);
    });

    lista.appendChild(clone);
  });

  let subtotal = carrinho.reduce(function (acc, item) {
    return acc + item.preco * item.qtd;
  }, 0);

  let total = subtotal;
  let valorDesconto = 0;
  let valorTaxaPrioridade = 10.0;

  if (checkboxPrioridade.checked) {
    valorTaxaPrioridade = valorTaxaPrioridade;
    total = total + valorTaxaPrioridade;
  }

  if (cupomAplicado) {
    valorDesconto = (subtotal * cupomAplicado.desconto) / 100;
    total = total - valorDesconto;
  }

  const totalContainer = document.querySelector(".total");

  if (cupomAplicado || checkboxPrioridade.checked) {
    let htmlResumo = '<div class="resumo-valores">';
    
    // Subtotal
    htmlResumo += '<div class="subtotal-linha">' +
      "<span>Subtotal:</span>" +
      "<span>R$ " + subtotal.toFixed(2).replace(".", ",") + "</span>" +
      "</div>";
    
    if (checkboxPrioridade.checked) {
      htmlResumo += '<div class="subtotal-linha">' +
        "<span>Taxa de Prioridade:</span>" +
        "<span>+ R$ " + valorTaxaPrioridade.toFixed(2).replace(".", ",") + "</span>" +
        "</div>";
    }
    
    // Desconto - se houver cupom
    if (cupomAplicado) {
      htmlResumo += '<div class="desconto-linha">' +
        "<span>Desconto (" + cupomAplicado.codigo + " -" + cupomAplicado.desconto + "%):</span>" +
        "<span>- R$ " + valorDesconto.toFixed(2).replace(".", ",") + "</span>" +
        "</div>";
    }
    
    // Total final
    htmlResumo += '<div class="total-linha">' +
      "<span>Total:</span>" +
      "<strong>R$ " + total.toFixed(2).replace(".", ",") + "</strong>" +
      "</div></div>";
    
    totalContainer.innerHTML = htmlResumo;
  
    
  } else {
    totalContainer.innerHTML =
      "<span>Total:</span>" +
      "<strong>R$ " + total.toFixed(2).replace(".", ",") + "</strong>";
  }
  
  
  return total; 
}

const botoesAdicionar = document.querySelectorAll(".adicionar");


botoesAdicionar.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const card = botao.closest(".item-card");
    const nome = card.querySelector("h3").innerText.trim();
    const preco = precos[nome] || 0;

    adicionarAoCarrinho(nome, preco);
  });
});

btnAplicarCupom.addEventListener("click", aplicarCupom);

// POPUP
btnPedido.addEventListener("click", function () {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio! Adicione itens antes de fechar o pedido.");
    return;
  }

    const totalPedido = atualizarCarrinho(); 

    const valorTotalPopup = document.getElementById("valor-total");

    valorTotalPopup.textContent = totalPedido.toFixed(2).replace(".", ",");
  
    popupPagamento.style.display = "flex";
});

btnPagar.addEventListener("click", function (event) { 
    event.preventDefault(); 

    const inputCliente = document.getElementById("nomeCliente");
    const nomeCliente = inputCliente.value.trim() || "Cliente"; 
    const temPrioridade = document.getElementById("prioridade").checked;
    
    if (inputCliente.value.trim() ===""){
        alert("Digite o nome para finalizar o pedido.");
        return; 
    }

    // CAPTURA O MÉTODO DE PAGAMENTO SELECIONADO
    const formPagamento = document.getElementById("form-pagamento");
    const pagamentoSelecionado = formPagamento.querySelector('input[name="pagamento"]:checked');
    
    let tipoPagamento = "Não Especificado";
    if (pagamentoSelecionado) {
        tipoPagamento = pagamentoSelecionado.value.toUpperCase();
    } else {
        alert("Por favor, selecione uma forma de pagamento (PIX, CRÉDITO ou DÉBITO).");
        return; 
    }

    let subtotal = carrinho.reduce(function (acc, item) {
        return acc + item.preco * item.qtd;
    }, 0);

    let totalPedido = subtotal;
    let descontoAplicado = 0;
    
    if (temPrioridade) {
        totalPedido = totalPedido + valorTaxaPrioridade;
    }

    if (cupomAplicado) {
        descontoAplicado = (subtotal * cupomAplicado.desconto) / 100;
        totalPedido = totalPedido - descontoAplicado;
    }

    const novoPedido = {
        id: Date.now(),
        cliente: nomeCliente,
        itens: carrinho.map(function (item) {
            return {
                nome: item.nome,
                qtd: item.qtd,
                preco: item.preco,
            };
        }),
        prioridade: temPrioridade,
        valorTaxaPrioridade: temPrioridade ? valorTaxaPrioridade : 0,
        status: "aguardando",
        subtotal: subtotal,
        cupom: cupomAplicado
            ? {
                codigo: cupomAplicado.codigo,
                desconto: cupomAplicado.desconto,
                valor: descontoAplicado,
            }
            : null,
        total: totalPedido,
        dataHora: new Date().toISOString(),
    };

    const pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
    pedidos.push(novoPedido);
    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    meuPedidoId = novoPedido.id;
    localStorage.setItem("meuPedidoId", meuPedidoId);

    // 🚨 1. ALERTA DE PAGAMENTO REALIZADO COM SUCESSO
    alert(`Pagamento via ${tipoPagamento} realizado com sucesso!`);

    // 🚨 2. FECHA O POPUP DE PAGAMENTO E ABRE O DE SUCESSO
    popupPagamento.style.display = "none";
    pagRealizado.style.display = "flex";
});

btnPagRealizado.addEventListener("click", function () {
    // 1. Fecha o popup de sucesso
    pagRealizado.style.display = "none";

    // 2. RESETA O CARRINHO E DADOS LOCAIS
    carrinho = [];
    salvarCarrinho();
    resetarCupom();
    document.getElementById("nomeCliente").value = "";
    document.getElementById("prioridade").checked = false;
    
    // ATUALIZA A EXIBIÇÃO DO CARRINHO
    atualizarCarrinho();

    
});


//NOTIFIÇÕES
if (btnFecharPedidoPronto) {
  btnFecharPedidoPronto.addEventListener("click", function () {
    popupPedidoPronto.style.display = "none";

    const pedidosProntos =
      JSON.parse(localStorage.getItem("pedidosProntos")) || [];
    const novaLista = pedidosProntos.filter(function (pedido) {
      return pedido.id != meuPedidoId;
    });
    localStorage.setItem("pedidosProntos", JSON.stringify(novaLista));
  });
}

function verificarStatusPedido() {
  if (!meuPedidoId) return;

  const pedidoPronto = JSON.parse(localStorage.getItem("pedidoPronto"));

  if (
    pedidoPronto &&
    pedidoPronto.id == meuPedidoId &&
    pedidoPronto.notificarCliente
  ) {
    if (popupPedidoPronto) popupPedidoPronto.style.display = "flex";

    localStorage.removeItem("pedidoPronto");
    localStorage.removeItem("meuPedidoId");
    meuPedidoId = null;
  }
}

setInterval(verificarStatusPedido, 5000);

verificarStatusPedido();
atualizarCarrinho();