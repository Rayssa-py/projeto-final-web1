const telas = document.querySelectorAll(".tela-etapa");
const botoesVerSalas = document.querySelectorAll(".btn-ver-salas");
const botoesSala = document.querySelectorAll(".btn-sala");
const botaoVoltarCatalogo = document.getElementById("btn-voltar-catalogo");
const botaoVoltarSalas = document.getElementById("btn-voltar-salas");
const tituloFilme = document.getElementById("titulo-filme-selecionado");
const infoSessao = document.getElementById("info-sessao-atual");
const mapaAssentos = document.querySelector(".mapa-assentos");
const mensagem = document.getElementById("mensagem-reserva");
const listaAssentos = document.getElementById("lista-assentos");
const quantidadeAssentos = document.getElementById("qtd-assentos");
const tipoIngresso = document.getElementById("tipo-ingresso");
const valorTotal = document.getElementById("valor-total");
const botaoLimpar = document.getElementById("btn-limpar");
const botaoConfirmar = document.getElementById("btn-confirmar");

const precoInteira = 30;
const precoMeia = 15;

let filmeAtual = "";
let salaAtual = "";
let assentosSelecionados = [];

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

function definirEstado(assento, estado) {
  assento.classList.remove("livre", "selecionado", "ocupado");
  assento.classList.add(estado);
}

function exibirMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = "mensagem " + tipo;
}

function limparMensagem() {
  mensagem.textContent = "";
  mensagem.className = "mensagem";
}

function obterPrecoUnitario() {
  if (tipoIngresso.value === "meia") {
    return precoMeia;
  }
  return precoInteira;
}

function calcularTotal() {
  return assentosSelecionados.length * obterPrecoUnitario();
}

function atualizarResumo() {
  if (assentosSelecionados.length === 0) {
    listaAssentos.textContent = "Nenhum";
  } else {
    listaAssentos.textContent = assentosSelecionados.join(", ");
  }

  if (quantidadeAssentos) {
    quantidadeAssentos.textContent = assentosSelecionados.length;
  }

  valorTotal.textContent = calcularTotal().toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function clicarNoAssento(evento) {
  let assento = evento.target.closest(".assento");
  if (assento === null) {
    return;
  }

  let codigo = assento.dataset.assento;

  if (assento.classList.contains("ocupado")) {
    exibirMensagem("O assento " + codigo + " está ocupado.", "erro");
    return;
  }

  if (assento.classList.contains("selecionado")) {
    definirEstado(assento, "livre");
    assentosSelecionados = assentosSelecionados.filter(function (item) {
      return item !== codigo;
    });
  } else {
    definirEstado(assento, "selecionado");
    assentosSelecionados.push(codigo);
  }

  assentosSelecionados.sort();
  limparMensagem();
  atualizarResumo();
}

function limparSelecao() {
  for (let i = 0; i < assentosSelecionados.length; i++) {
    let assento = mapaAssentos.querySelector('[data-assento="' + assentosSelecionados[i] + '"]');
    definirEstado(assento, "livre");
  }

  assentosSelecionados = [];
  atualizarResumo();
  exibirMensagem("Seleção limpa.", "sucesso");
}

function confirmarReserva() {
  if (assentosSelecionados.length === 0) {
    exibirMensagem("Selecione pelo menos um assento.", "erro");
    return;
  }

  let lista = assentosSelecionados.join(", ");
  let total = valorTotal.textContent;

  for (let i = 0; i < assentosSelecionados.length; i++) {
    let assento = mapaAssentos.querySelector('[data-assento="' + assentosSelecionados[i] + '"]');
    definirEstado(assento, "ocupado");
  }

  assentosSelecionados = [];
  atualizarResumo();
  exibirMensagem("Reserva confirmada! Assentos: " + lista + ". Total: R$ " + total + ".", "sucesso");
}

mapaAssentos.addEventListener("click", clicarNoAssento);
botaoConfirmar.addEventListener("click", confirmarReserva);
botaoLimpar.addEventListener("click", limparSelecao);

tipoIngresso.addEventListener("change", atualizarResumo);

mostrarTela("tela-catalogo");
atualizarResumo();