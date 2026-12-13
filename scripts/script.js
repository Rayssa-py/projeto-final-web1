const telas = document.querySelectorAll(".tela-etapa");
const botoesVerSalas = document.querySelectorAll(".btn-ver-salas");
const botoesSala = document.querySelectorAll(".btn-sala");
const botaoVoltarCatalogo = document.getElementById("btn-voltar-catalogo");
const botaoVoltarSalas = document.getElementById("btn-voltar-salas");
const tituloFilme = document.getElementById("titulo-filme-selecionado");
const infoSessao = document.getElementById("info-sessao-atual");
const mapaAssentos = document.querySelector(".mapa-assentos");
const assentos = document.querySelectorAll(".assento");
const listaAssentos = document.getElementById("lista-assentos");
const quantidadeAssentos = document.getElementById("qtd-assentos");
const tipoIngresso = document.getElementById("tipo-ingresso");
const valorTotal = document.getElementById("valor-total");
const mensagem = document.getElementById("mensagem-reserva");
const botaoConfirmar = document.getElementById("btn-confirmar");
const botaoLimpar = document.getElementById("btn-limpar");

let precoInteira = 0;
let filmeAtual = "";
let salaAtual = "";
let assentosSelecionados = [];
let ocupadosPorSessao = {};
let ocupadosIniciais = [];

const avisoLeitor = document.createElement("div");
avisoLeitor.setAttribute("aria-live", "polite");
avisoLeitor.style.position = "absolute";
avisoLeitor.style.width = "1px";
avisoLeitor.style.height = "1px";
avisoLeitor.style.overflow = "hidden";
avisoLeitor.style.clip = "rect(0 0 0 0)";
document.body.appendChild(avisoLeitor);

mapaAssentos.setAttribute("role", "group");
mapaAssentos.setAttribute("aria-label", "Mapa de assentos");

for (let i = 0; i < assentos.length; i++) {
  if (assentos[i].classList.contains("ocupado")) {
    ocupadosIniciais.push(assentos[i].dataset.assento);
    definirEstado(assentos[i], "ocupado");
  } else {
    definirEstado(assentos[i], "livre");
  }
}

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

function exibirMensagem(texto, tipo) {
  if (tipo === "erro") {
    mensagem.setAttribute("role", "alert");
  } else {
    mensagem.setAttribute("role", "status");
  }
  mensagem.textContent = texto;
  mensagem.className = "mensagem " + tipo;
}

function anunciar(texto) {
  avisoLeitor.textContent = texto;
}

function limparMensagem() {
  mensagem.textContent = "";
  mensagem.className = "mensagem";
}

function definirEstado(assento, estado) {
  assento.classList.remove("livre", "selecionado", "ocupado");
  assento.classList.add(estado);
  assento.setAttribute("aria-label", "Assento " + assento.dataset.assento + ", " + estado);
  assento.setAttribute("aria-disabled", estado === "ocupado");
}

function obterSessao() {
  return filmeAtual + " - " + salaAtual;
}

function obterPrecoUnitario() {
  if (tipoIngresso.value === "meia") {
    return precoInteira / 2;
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

function prepararMapa() {
  let sessao = obterSessao();

  if (ocupadosPorSessao[sessao] === undefined) {
    ocupadosPorSessao[sessao] = ocupadosIniciais.slice();
  }

  for (let i = 0; i < assentos.length; i++) {
    if (ocupadosPorSessao[sessao].includes(assentos[i].dataset.assento)) {
      definirEstado(assentos[i], "ocupado");
    } else {
      definirEstado(assentos[i], "livre");
    }
  }

  tipoIngresso.value = "inteira";
  assentosSelecionados = [];
  atualizarResumo();
  limparMensagem();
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

  if (assento.classList.contains("selecionado")) {
    anunciar("Assento " + codigo + " selecionado. Total: R$ " + valorTotal.textContent);
  } else {
    anunciar("Assento " + codigo + " desmarcado. Total: R$ " + valorTotal.textContent);
  }
}

function mudarTipoIngresso() {
  atualizarResumo();
  anunciar("Total: R$ " + valorTotal.textContent);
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
  let sessao = obterSessao();

  for (let i = 0; i < assentosSelecionados.length; i++) {
    let assento = mapaAssentos.querySelector('[data-assento="' + assentosSelecionados[i] + '"]');
    definirEstado(assento, "ocupado");
    ocupadosPorSessao[sessao].push(assentosSelecionados[i]);
  }

  assentosSelecionados = [];
  atualizarResumo();
  exibirMensagem("Reserva confirmada! Assentos: " + lista + ". Total: R$ " + total + ".", "sucesso");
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
    precoInteira = Number(botoesSala[i].dataset.preco);
    infoSessao.textContent = filmeAtual + " • " + salaAtual;
    prepararMapa();
    mostrarTela("tela-reserva");
  });
}

botaoVoltarCatalogo.addEventListener("click", function () {
  mostrarTela("tela-catalogo");
});

botaoVoltarSalas.addEventListener("click", function () {
  assentosSelecionados = [];
  atualizarResumo();
  limparMensagem();
  mostrarTela("tela-salas");
});

mapaAssentos.addEventListener("click", clicarNoAssento);
tipoIngresso.addEventListener("change", mudarTipoIngresso);
botaoLimpar.addEventListener("click", limparSelecao);
botaoConfirmar.addEventListener("click", confirmarReserva);

mostrarTela("tela-catalogo");
atualizarResumo();