// Seleciona o número do HTML (começa em 48)
const numeroAtendidos = document.getElementById("clientes-atendidos");

// Lê o valor inicial diretamente do HTML
let atendidos = Number(numeroAtendidos.textContent);

// Função chamada sempre que um cliente é atendido
function incrementarClientesAtendidos() {
  atendidos++;
  numeroAtendidos.textContent = atendidos;
}

window.addEventListener("storage", (event) => {
  if (event.key === "incrementarAtendidos") {
    incrementarClientesAtendidos();
  }
});
