document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const emailInput = document.getElementById("email");

  const popup = document.getElementById("popup");
  const popupText = document.getElementById("popup-text");
  const popupBtn = document.getElementById("popup-btn");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {
      alert("Por favor, insira seu e-mail.");
      return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValido.test(email)) {
      alert("Por favor, insira um e-mail válido.");
      return;
    }

    // EXIBE O POPUP
    popupText.textContent = `O link para recuperar a senha foi enviado para: ${email}`;
    popup.style.display = "flex"; // mostra o pop-up
  });

  // Fechar o popup e redirecionar ao login
  popupBtn.addEventListener("click", function () {
    popup.style.display = "none";
    window.location.href = "login.html";
  });
});
