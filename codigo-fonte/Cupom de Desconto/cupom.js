const form = document.getElementById("cupomForm");
const inputCodigo = document.getElementById("codigo");
const inputDesconto = document.getElementById("valorDesconto");
const inputValidade = document.getElementById("validade");
const inputDescricao = document.getElementById("descricao");

function getCupons() {
  const cupons = localStorage.getItem("cupons");
  return cupons ? JSON.parse(cupons) : [];
}

function saveCupons(cupons) {
  localStorage.setItem("cupons", JSON.stringify(cupons));
}

function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function criarCupom(dados) {
  const cupons = getCupons();

  const codigoExiste = cupons.some(
    (c) => c.codigo.toUpperCase() === dados.codigo.toUpperCase()
  );

  if (codigoExiste) {
    alert("Este código de cupom já existe!");
    return false;
  }

  const novoCupom = {
    id: gerarId(),
    codigo: dados.codigo.toUpperCase(),
    desconto: Number(dados.desconto),
    validade: dados.validade,
    descricao: dados.descricao,
    ativo: true,
    criadoEm: new Date().toISOString(),
  };

  cupons.push(novoCupom);
  saveCupons(cupons);

  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const dados = {
    codigo: inputCodigo.value.trim(),
    desconto: inputDesconto.value,
    validade: inputValidade.value,
    descricao: inputDescricao.value.trim(),
  };

  if (dados.desconto < 1 || dados.desconto > 100) {
    alert("O desconto deve ser entre 1% e 100%");
    return;
  }

  const hoje = new Date().toISOString().split("T")[0];
  if (dados.validade < hoje) {
    alert("A data de validade não pode ser no passado");
    return;
  }

  if (criarCupom(dados)) {
    alert(`Cupom ${dados.codigo.toUpperCase()} criado com sucesso!`);
    form.reset();
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const hoje = new Date().toISOString().split("T")[0];
  inputValidade.setAttribute("min", hoje);
});
