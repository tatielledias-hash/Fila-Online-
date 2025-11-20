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

// Atualiza automaticamente a cada 2 segundos (fila do cliente pode mudar)
setInterval(filaDashboard, 2000);
