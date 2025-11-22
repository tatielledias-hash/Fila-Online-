
const Massas = [
  { name: "Spaghetti alla Carbonara", description: "Spaghetti com pancetta, ovos e parmesão", price: 18 },
  { name: "Lasagna alla Bolognese", description: "Massa em camadas com molho bolonhesa e béchamel", price: 20 },
  { name: "Risotto ai Funghi", description: "Risoto cremoso com cogumelos frescos", price: 22 },
  { name: "Penne all'Arrabbiata", description: "Massa com molho de tomate picante", price: 16 },
];

const Pizza = [
  { name: "Pizza Margherita", description: "Molho de tomate, mozzarella e manjericão", price: 15 },
  { name: "Pizza Quattro Formaggi", description: "Mistura de quatro queijos italianos", price: 18 },
  { name: "Pizza Prosciutto e Funghi", description: "Presunto parma e cogumelos", price: 19 },
  { name: "Pizza Diavola", description: "Molho de tomate, mozzarella e salame picante italiano", price: 18 }
];

const drinks = [
    { name: "Vinho Tinto da Casa", description: "Opção em garrafa", price: 15  },
    { name: "Aperol Spritz", description: "Coquetel italiano refrescante", price: 12},
    { name: "Suco Natural de Laranja", description: "Suco 100% natural de laranja", price: 6 },
    { name: "Água Mineral", description: "Água mineral natural 500ml", price: 3 } 
];

const Sobremesas = [
   { name: "Tiramisù", description: "Sobremesa clássica italiana com café e mascarpone", price: 10 },
   { name: "Panna Cotta", description: "Creme suave com calda de frutas vermelhas", price: 9 },
   { name: "Cannoli Siciliani", description: "Massa crocante recheada com creme de ricota doce e raspas de chocolate", price: 11 }

];

let order = [];

// Função para renderizar cards
function renderCards(items, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    items.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.name = item.name;
        card.dataset.price = item.price;
        card.innerHTML = `
            <h4>${item.name}</h4>
            <p>${item.description}</p>
            <p><strong>$${item.price}</strong></p>
        `;
        card.addEventListener("click", () => toggleItem(card));
        container.appendChild(card);
    });
}


// Adicionar ou remover item do pedido
function toggleItem(card) {
    const name = card.dataset.name;
    const price = parseFloat(card.dataset.price);
    const existing = order.find(item => item.name === name);
    if(existing) {
        
        order = order.filter(item => item.name !== name);
        card.classList.remove("selected");
    } else {
        
        order.push({ name, price, quantity: 1 });
        card.classList.add("selected");
    }
    renderOrderTable();
}

// Remover item da tabela
function removeItem(name) {
    order = order.filter(item => item.name !== name);
    document.querySelectorAll(".card").forEach(c => {
        if(c.dataset.name === name) c.classList.remove("selected");
    });
    renderOrderTable();
}

// Atualizar quantidade
function updateQuantity(name, quantity) {
    const item = order.find(i => i.name === name);
    if(item) {
        item.quantity = quantity;
        if(item.quantity <= 0) removeItem(name);
    }
    renderOrderTable();
}

// Renderizar tabela do pedido
function renderOrderTable() {
    const tbody = document.querySelector("#orderTable tbody");
    tbody.innerHTML = "";
    let total = 0;
    order.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>$${item.price}</td>
            <td><input type="number" min="1" value="${item.quantity}"
                onchange="updateQuantity('${item.name}', parseInt(this.value))"></td>
            <td>$${subtotal.toFixed(2)}</td>
            <td><button onclick="removeItem('${item.name}')">X</button></td>
        `;
        tbody.appendChild(row);
    });

    if(document.getElementById("fastPickup").checked) total += 5;
    document.getElementById("total").textContent = `Total: $${total.toFixed(2)}`;
}

// Esperar carregar antes de renderizar os cards
document.addEventListener("DOMContentLoaded", () => {
    renderCards(Massas, "Massas");
    renderCards(Pizza, "Pizza");
    renderCards(drinks, "drinks");
    renderCards(Sobremesas, "Sobremesas");

    // Atualiza total se a opção de retirada rápida mudar
    document.getElementById("fastPickup").addEventListener("change", renderOrderTable);

    // Confirmar pedido
       document.getElementById("confirmButton").addEventListener("click", () => {
        if(order.length === 0) return alert("Selecione pelo menos um item.");
        let confirmationHTML = "<h3>Pedido Confirmado!</h3><ul>";
        order.forEach(item => {
            confirmationHTML += `<li>${item.name} x${item.quantity} - $${(item.price*item.quantity).toFixed(2)}</li>`;
        });
        if(document.getElementById("fastPickup").checked) confirmationHTML += `<li>Retirada rápida - $5</li>`;
        const total = document.getElementById("total").textContent.split("$")[1];
        confirmationHTML += `</ul><p><strong>Total: $${total}</strong></p>`;
        
        document.getElementById("confirmation").innerHTML = confirmationHTML;

        
document.addEventListener("DOMContentLoaded", () => {
    
    // Carregar nome do cliente
    const nomeSalvo = localStorage.getItem("nomeCliente");
    if (nomeSalvo) {
        document.getElementById("nomeCliente").value = nomeSalvo;
    }

    // Carregar pedido salvo
    const pedidoSalvo = localStorage.getItem("pedidoCliente");
    if (pedidoSalvo) {
        order = JSON.parse(pedidoSalvo);
        renderOrderTable();
    }

    // Carregar opção de retirada rápida
    const fastSaved = localStorage.getItem("fastPickup");
    if (fastSaved === "true") {
        document.getElementById("fastPickup").checked = true;
    }

    renderOrderTable();
});


// Salvar nome automaticamente enquanto o cliente digita
document.getElementById("nomeCliente").addEventListener("input", function () {
    const nome = this.value.trim();
    localStorage.setItem("nomeCliente", nome);
});


// Salvar a opção de retirada rápida sempre que o cliente mudar
document.getElementById("fastPickup").addEventListener("change", function () {
    localStorage.setItem("fastPickup", this.checked);
});


// Salvar o pedido FINAL quando o cliente confirmar
document.getElementById("confirmButton").addEventListener("click", () => {

    if (order.length === 0) {
        alert("Selecione pelo menos um item.");
        return;
    }

    // Salvar pedido no localStorage
    localStorage.setItem("pedidoCliente", JSON.stringify(order));

    // Salvar total
    const total = document.getElementById("total").textContent.split("$")[1];
    localStorage.setItem("totalPedido", total);

    // Salvar retirada rápida
    const fast = document.getElementById("fastPickup").checked;
    localStorage.setItem("fastPickup", fast);

    // Mensagem final
    alert("Pedido salvo com sucesso no localStorage!");
});

// CUPONS DE DESCONTO

// Lista de cupons e descontos
const cuponsValidos = {
    "DESCONTO10": 10,
    "PROMO20": 20,
    "FRETEGRATIS": 5, // exemplo: pode usar como você quiser
};

// Cupom aplicado atualmente
let cupomAplicado = null;

// Aplicar cupom
document.getElementById("aplicarCupom").addEventListener("click", () => {
    const cupomDigitado = document.getElementById("cupomInput").value.trim().toUpperCase();
    const msg = document.getElementById("cupomMsg");

    if (cuponsValidos[cupomDigitado]) {
        cupomAplicado = cupomDigitado;
        msg.textContent = `Cupom aplicado! Desconto de ${cuponsValidos[cupomDigitado]}%`;
        msg.style.color = "green";
        renderOrderTable(); // recalcula total com desconto
    } else {
        msg.textContent = "Cupom inválido!";
        msg.style.color = "red";
        cupomAplicado = null;
        renderOrderTable();
    }
});

        

    });
});
