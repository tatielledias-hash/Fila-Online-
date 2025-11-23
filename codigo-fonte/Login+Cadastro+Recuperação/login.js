let userType = "cliente";

function selectUserType(type) {
  userType = type;

  const btnCliente = document.getElementById("btn-cliente");
  const btnEstabelecimento = document.getElementById("btn-estabelecimento");

  if (type === "cliente") {
    btnCliente.classList.add("active");
    btnEstabelecimento.classList.remove("active");
  } else {
    btnCliente.classList.remove("active");
    btnEstabelecimento.classList.add("active");
  }

  /*const displayText = type === 'cliente' ? 'Cliente' : 'Estabelecimento';
  document.getElementById('user-type-display').textContent = displayText;*/

  let displayText = document.getElementById("user-type-display");

  if (type === "cliente") {
    displayText.textContent = "Cliente";
  } else {
    displayText.textContent = "Estabelecimento";
  }
}

function handleLogin(event) {
  event.preventDefault();

  if (userType === "cliente") {
    window.location.href = "../pagina-inicial+fila/index.html";
  } else {
    window.location.href =
      "../pagina-inicial+fila_Estabelecimento/index-estabelecimento.html";
  }
}

document.getElementById("login-form").addEventListener("submit", handleLogin);
