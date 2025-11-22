document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".form");
  const nomeInput = document.getElementById("nome");
  const emailInput = document.getElementById("email"); // seu HTML usa "telefone" para o campo de e-mail
  const senhaInput = document.getElementById("senha"); // seu HTML usa "cpf" para o campo de senha
  const confirmarInput = document.getElementById("confirmarSenha"); // seu HTML usa "email" para confirmar senha

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // impede o envio do formulário

    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    const senha = senhaInput.value;
    const confirmarSenha = confirmarInput.value;

    // --- Validações simples ---
    if (nome === "" || email === "" || senha === "" || confirmarSenha === "") {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    // Verifica formato básico de e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValido.test(email)) {
      alert("Por favor, insira um e-mail válido.");
      return;
    }

    // Verifica tamanho da senha
    if (senha.length < 6) {
      alert("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    // Verifica se as senhas coincidem
    if (senha !== confirmarSenha) {
      alert("As senhas não coincidem. Tente novamente.");
      return;
    }

    // Se tudo estiver correto:
    alert(`Cadastro realizado com sucesso!\nBem-vindo, ${nome}!`);

    // --- Exemplo opcional: salvar dados localmente (simulação de cadastro) ---
    const usuario = {
      nome: nome,
      email: email,
      senha: senha,
    };

    // Armazena no localStorage (simulando banco de dados)
    localStorage.setItem("usuarioRegistrado", JSON.stringify(usuario));

    // Redireciona para a página de login
    window.location.href = "login.html";
  });
});