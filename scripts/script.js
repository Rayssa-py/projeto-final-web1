const telas = document.querySelectorAll(".tela-etapa");
const botoesVerSalas = document.querySelectorAll(".btn-ver-salas");
const botoesSala = document.querySelectorAll(".btn-sala");
const botaoVoltarCatalogo = document.getElementById("btn-voltar-catalogo");
const botaoVoltarSalas = document.getElementById("btn-voltar-salas");
const tituloFilme = document.getElementById("titulo-filme-selecionado");
const infoSessao = document.getElementById("info-sessao-atual");

let filmeAtual = "";
let salaAtual = "";

function mostrarTela(idTela) {
  for (let i = 0; i < telas.length; i++) {
    if (telas[i].id === idTela) {
      telas[i].hidden = false;
      telas[i].classList.add("ativa");
    } else {
      telas[i].hidden = true;
      telas[i].classList.remove("ativa");
    }
  }
}

for (let i = 0; i < botoesVerSalas.length; i++) {
  botoesVerSalas[i].addEventListener("click", function () {
    filmeAtual = botoesVerSalas[i].dataset.filme;
    tituloFilme.textContent = filmeAtual;
    mostrarTela("tela-salas");
  });
}

for (let i = 0; i < botoesSala.length; i++) {
  botoesSala[i].addEventListener("click", function () {
    salaAtual = botoesSala[i].dataset.sala;
    infoSessao.textContent = filmeAtual + " • " + salaAtual;
    mostrarTela("tela-reserva");
  });
}

botaoVoltarCatalogo.addEventListener("click", function () {
  mostrarTela("tela-catalogo");
});

botaoVoltarSalas.addEventListener("click", function () {
  mostrarTela("tela-salas");
});

mostrarTela("tela-catalogo");
