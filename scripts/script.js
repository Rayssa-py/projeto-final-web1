const telas = document.querySelectorAll(".tela-etapa");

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

mostrarTela("tela-catalogo");
