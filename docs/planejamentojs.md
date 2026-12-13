# Planejamento JavaScript

## 1. Identificação

* **Nome da aplicação:** CineMaranguape — Sistema Web de Seleção e Reserva de Lugares
* **Arquivo de implementação:** `script.js` (JavaScript puro, sem bibliotecas)
* **Data de criação:** 09/12/2026
* **Data da última atualização:** 09/12/2026

---

## 2. Análise do ponto de partida

Este planejamento foi feito a partir do `index.html` atual e do DRI. Os elementos que o JavaScript vai usar já existem no HTML:

| Elemento | Identificação no HTML | Uso no JavaScript |
| :--- | :--- | :--- |
| Telas | `#tela-catalogo`, `#tela-salas`, `#tela-reserva` (classe `.tela-etapa`) | Mostrar apenas uma tela por vez |
| Botões de filme | `.btn-ver-salas` com `data-filme` | Ler o filme escolhido |
| Título da tela de salas | `#titulo-filme-selecionado` | Exibir o filme escolhido |
| Botões de sala | `.btn-sala` com `data-sala` e `data-preco` | Ler a sessão e o preço da inteira |
| Informação da sessão | `#info-sessao-atual` | Exibir "Filme • Sala" |
| Botões de voltar | `#btn-voltar-catalogo`, `#btn-voltar-salas` | Retornar à tela anterior |
| Mapa de assentos | `.mapa-assentos`, com 40 botões `.assento` e `data-assento` (A1 a E8) | Selecionar e bloquear assentos |
| Estados do assento | classes `livre`, `selecionado`, `ocupado` | Representar o estado de cada assento |
| Tipo de ingresso | `#tipo-ingresso` (`inteira` / `meia`) | Definir o preço unitário |
| Resumo | `#lista-assentos`, `#valor-total` | Exibir assentos e total |
| Mensagens | `#mensagem-reserva` | Avisos ao usuário |
| Ações | `#btn-confirmar`, `#btn-limpar` | Confirmar e limpar |

### Estado da aplicação (variáveis globais)

O estado fica em variáveis do JavaScript. O DOM serve apenas para mostrar esse estado.

| Variável (nome previsto) | Tipo | Finalidade |
| :--- | :--- | :--- |
| `filmeAtual` | texto | Filme escolhido no catálogo |
| `salaAtual` | texto | Sala/horário escolhido |
| `precoInteira` | número | Preço da inteira da sala escolhida (vem de `data-preco`) |
| `assentosSelecionados` | array de textos | Códigos selecionados e ainda não confirmados (ex.: `["B3", "B4"]`) |
| `ocupadosPorSessao` | objeto | Para cada sessão (chave `"filme - sala"`), o array de assentos ocupados |

### Regras de negócio adotadas

* Um assento está em **um** estado por vez: `livre`, `selecionado` ou `ocupado`.
* O preço depende da sala: o valor da inteira vem de `data-preco` (Sala 01 = R$ 28,00 e Sala 02 = R$ 36,00) e a **meia-entrada custa 50% da inteira**.
* Cada sessão (filme + sala) tem sua própria ocupação. Reservar na Sala 01 não ocupa assentos da Sala 02.
* Ao sair da tela de reserva sem confirmar, a seleção é descartada.
* Os assentos ocupados iniciais de cada sessão são lidos do HTML (classe `ocupado`) na primeira vez que a sessão é aberta.

---

## 3. Tabela de planejamento da equipe

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RF08** (proposto, ver seção 5) — Navegação entre telas | Clicar em "Ver Salas", em uma sala ou em "Voltar" | `.tela-etapa`, `.btn-ver-salas`, `.btn-sala`, `#btn-voltar-catalogo`, `#btn-voltar-salas`, `#titulo-filme-selecionado`, `#info-sessao-atual` | 1. Ao carregar, mostrar só o catálogo. Cada tela é escondida ou mostrada pela propriedade `hidden` (e pela classe `ativa`, para o CSS poder estilizar), assim a navegação funciona mesmo sem regras de CSS.<br>2. Em "Ver Salas": ler `data-filme`, guardar em `filmeAtual`, escrever no título e mostrar a tela de salas.<br>3. Em uma sala: ler `data-sala` e `data-preco` (convertendo para número), guardar em `salaAtual` e `precoInteira`, atualizar `#info-sessao-atual`, preparar o mapa da sessão e mostrar a tela de reserva.<br>4. Em "Voltar": descartar a seleção não confirmada e mostrar a tela anterior. | Função `mostrarTela(id)`; `querySelectorAll` + `forEach` + `addEventListener("click")`; `dataset`; `hidden`; `classList.add/remove`; `textContent`; `Number()` | Leandro Willyan |
| **RF02** — Selecionar e desmarcar assentos | Clicar em um assento livre ou já selecionado | `.mapa-assentos`, botões `.assento` com `data-assento` | 1. Escutar o clique no `.mapa-assentos` (delegação de eventos) e identificar o assento com `evento.target.closest(".assento")`. Se o clique não foi em um assento, ignorar.<br>2. Ler o código em `dataset.assento`.<br>3. Se estiver `selecionado`: voltar para `livre` e remover o código de `assentosSelecionados`.<br>4. Se estiver `livre`: passar para `selecionado` e adicionar o código ao array (sem duplicar).<br>5. Chamar `atualizarResumo()`. | Função `aoClicarNoAssento(evento)`; função `definirEstado(assento, estado)` (troca a classe e o `aria-pressed`); `closest`; `dataset`; `classList.contains/add/remove`; `if / else`; `push`, `filter`, `includes`, `sort` | Leandro Willyan |
| **RF03** — Impedir seleção de ocupados | Clicar em um assento ocupado | Botões `.assento.ocupado`, `#mensagem-reserva` | 1. Dentro de `aoClicarNoAssento`, **antes** de qualquer alteração, verificar se o assento tem a classe `ocupado`.<br>2. Se estiver ocupado: exibir "O assento X está ocupado" em `#mensagem-reserva` e encerrar a função com `return`, sem mexer no estado nem no array.<br>3. A verificação é feita no JS mesmo que o CSS/HTML também bloqueie (não depender só de `disabled`). | `classList.contains("ocupado")`; `if` com `return` antecipado; `textContent`; `setAttribute("aria-disabled", "true")` nos ocupados | Leandro Willyan |
| **RF06** — Painel de resumo | Selecionar ou desmarcar assentos | `#lista-assentos`, `#valor-total`, novo `#qtd-assentos` (ver seção 5) | Função `atualizarResumo()`, chamada sempre que a seleção ou o tipo de ingresso mudar.<br>1. Se o array estiver vazio, mostrar "Nenhum" e quantidade 0.<br>2. Senão, mostrar os códigos ordenados e separados por vírgula e a quantidade (`length`).<br>3. Chamar `calcularTotal()` e exibir o valor. | Função `atualizarResumo()`; `join(", ")`; `length`; `sort`; `textContent`; operador ternário | Leandro Willyan |
| **RF05** — Tipo de ingresso | Trocar a opção no `<select>` | `#tipo-ingresso`, `#valor-total` | 1. Escutar o evento `change` do select.<br>2. Chamar `atualizarResumo()`, que lê `tipoIngresso.value`.<br>3. Preço unitário = `precoInteira` se `inteira`, ou `precoInteira / 2` se `meia`. | `addEventListener("change")`; `.value`; função `obterPrecoUnitario()`; `if / else` | Leandro Willyan |
| **RF04** — Valor total em tempo real | Selecionar, desmarcar ou trocar o tipo de ingresso | `#valor-total` | 1. Total = quantidade de assentos × preço unitário.<br>2. Formatar em reais com duas casas e vírgula (ex.: `56,00`) usando `toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })`.<br>3. Exibir só o número, pois o "R$" já está no HTML.<br>4. Com 0 assentos, o total é `0,00`. | Função `calcularTotal()`; multiplicação; `toLocaleString`; `textContent` | Leandro Willyan |
| **RF07** — Confirmar reserva | Clicar em "Confirmar Reserva" | `#btn-confirmar`, `.assento`, `#mensagem-reserva`, resumo | 1. Se não houver assentos selecionados, exibir "Selecione ao menos um assento" e parar.<br>2. Guardar uma cópia da lista e do total para a mensagem (antes de limpar).<br>3. Para cada assento selecionado: adicionar à lista de ocupados da sessão (`ocupadosPorSessao`) e mudar o estado para `ocupado`.<br>4. Esvaziar `assentosSelecionados`, chamar `atualizarResumo()` e exibir a mensagem de sucesso com assentos e total. | `addEventListener("click")`; `forEach`; `querySelector` com `[data-assento="..."]`; `push`; `[...array]` (cópia); `if`; `textContent` | Leandro Willyan |
| **RF07** — Limpar seleção | Clicar em "Limpar Seleção" | `#btn-limpar`, `.assento.selecionado` | 1. Percorrer os assentos do array e devolver cada um ao estado `livre`.<br>2. Esvaziar o array.<br>3. Chamar `atualizarResumo()` e exibir "Seleção limpa".<br>4. Assentos ocupados não são alterados. | `forEach`; `definirEstado()`; `addEventListener("click")`; atribuição `assentosSelecionados = []` | Leandro Willyan |
| **RF01** — Reaplicar o mapa por sessão (apoio ao RF01) | Abrir uma sessão | `.assento` (40 botões) | Função `prepararMapa()`, chamada ao entrar na reserva:<br>1. Se a sessão ainda não existe em `ocupadosPorSessao`, criá-la a partir dos assentos que já nascem `ocupado` no HTML.<br>2. Percorrer todos os `.assento`, deixando-os `livre` ou `ocupado` conforme a sessão.<br>3. Zerar `assentosSelecionados`, o resumo e a mensagem. | `querySelectorAll(".assento")`; `forEach`; `includes`; objeto com chave `"filme - sala"`; `definirEstado()` | Leandro Willyan |

**Revisão cruzada:** Rayssa Emelly confere, antes de cada commit relevante, se o código segue esta tabela e se os testes do `relatorio-testes.md` cobrem cada linha.

### Funções previstas (visão geral)

| Função | Responsabilidade |
| :--- | :--- |
| `iniciar()` | Seleciona os elementos, registra os eventos e mostra o catálogo |
| `mostrarTela(id)` | Exibe apenas a tela indicada |
| `prepararMapa()` | Monta o estado visual do mapa para a sessão atual |
| `aoClicarNoAssento(evento)` | Trata o clique (RF02 e RF03) |
| `definirEstado(assento, estado)` | Muda o assento para `livre`, `selecionado` ou `ocupado` |
| `obterPrecoUnitario()` | Retorna o preço da inteira ou da meia |
| `calcularTotal()` | Retorna quantidade × preço unitário |
| `atualizarResumo()` | Atualiza lista, quantidade e total na tela |
| `confirmarReserva()` | RF07 (confirmar) |
| `limparSelecao()` | RF07 (limpar) |
| `exibirMensagem(texto, tipo)` | Escreve em `#mensagem-reserva` (`sucesso` ou `erro`) |

### Ordem de implementação sugerida

Cada etapa deve ter commit próprio, citando o RF na mensagem (ex.: `Implementa seleção de assentos - RF02`).

1. Estrutura do `script.js`, `mostrarTela` e navegação (RF08).
2. Seleção e desmarcação (RF02) e bloqueio de ocupados (RF03).
3. Resumo com lista e quantidade (RF06).
4. Tipo de ingresso e total (RF05 e RF04).
5. Confirmar reserva e limpar seleção (RF07).
6. Ocupação separada por sessão (`prepararMapa`) e ajustes finais.

---

## 4. Revisões

| Data | Requisito | Mudança | Motivo |
| :--- | :--- | :--- | :--- |
| 09/12/2026 | Todos | Primeira versão do planejamento | Cumprir a etapa de planejamento antes da implementação |
| 09/12/2026 | RF04, RF05 | Preços fixos (inteira R$ 30,00 e meia R$ 15,00) para todas as salas, em vez de preço por sala | Manter coerência com o DRI |
| 09/12/2026 | RF04, RF05 | Volta o preço por sala (R$ 28,00 e R$ 36,00 na inteira) e a meia passa a ser 50% da inteira (versão 1.1.0) | O HTML já mostra os preços de cada sala e o total precisa ser igual ao que aparece nos botões |
| 13/12/2026 | RF02, RF03 | Inclui rótulos e avisos de acessibilidade nos assentos (versão 1.2.0) | Permitir que leitores de tela identifiquem o estado de cada assento |
| 13/12/2026 | RF05, RF08 | Ao entrar em uma sessão, o tipo de ingresso volta para inteira (versão 1.3.0). Na função `prepararMapa`, o valor do select recebe `"inteira"` antes de atualizar o resumo | Evitar que a escolha "meia" da sessão anterior continue valendo na nova sessão e altere o total sem o usuário perceber |
| 13/12/2026 | RF07, RF08 | No botão "Voltar" da tela de reserva, chamar a função `limparSelecao` em vez de só esvaziar o array (versão 1.4.0) | Antes, a seleção era apagada só na lógica e os assentos podiam continuar marcados na tela. Reaproveitar a função evita código repetido |

---

## 5. Pendências a resolver pela equipe antes de implementar

A análise do projeto encontrou inconsistências entre HTML, DRI e wireframe. Elas afetam o JavaScript e precisam ser decididas e registradas.

1. **Requisito de navegação não existe no DRI.** O HTML tem catálogo, escolha de sala e reserva, mas o DRI lista RF01 a RF07 sem esse fluxo. O wireframe rotula catálogo como RF04 e sala como RF05, o que conflita com o DRI (RF04 = total, RF05 = tipo de ingresso). Este planejamento usa a numeração do **DRI** e propõe o **RF08 — navegar entre catálogo, salas e reserva, mantendo o filme e a sala escolhidos**. Falta incluí-lo no DRI (com registro no histórico de alterações) e ajustar os rótulos do wireframe.
2. **Preços no DRI.** O código e o HTML usam preço por sala (R$ 28,00 e R$ 36,00 na inteira, meia = 50%), mas o RF05 do DRI ainda diz inteira R$ 30,00 e meia R$ 15,00. Atualizar o DRI e registrar a mudança no histórico de alterações dele.
3. **Falta o elemento da quantidade.** O RF06 pede quantidade total, mas o HTML só tem `#lista-assentos` e `#valor-total`. Pedir ao responsável pelo HTML (Felipe) que inclua, por exemplo, `<span id="qtd-assentos">0</span>`.
4. **Combinar com o CSS (John):** o JS esconde as telas com o atributo `hidden`. Se o CSS definir `display` em `.tela-etapa`, incluir a regra `.tela-etapa[hidden] { display: none; }`, senão o `hidden` não faz efeito. Combinar também as classes das mensagens (`sucesso` e `erro`) e do assento (`livre`, `selecionado`, `ocupado`).
5. **Arquivos faltando no repositório analisado:** `style.css` e `script.js` são chamados pelo `index.html`, mas não estavam no pacote enviado.
6. **Nome do arquivo do wireframe:** o README cita `wireframe.png`, mas o arquivo é `docs/wireframe.jpeg`.

---

## 6. Casos de atenção para os testes

Registrar no `relatorio-testes.md` (sem marcar como aprovado antes de executar):

* Clicar em um assento ocupado várias vezes seguidas: o estado e o resumo não mudam (RF03).
* Clicar muito rápido várias vezes no mesmo assento: termina coerente e o código não aparece duplicado na lista (RF02).
* Selecionar assentos, trocar entre inteira e meia várias vezes e conferir o total (RF04 e RF05).
* Confirmar sem nenhum assento selecionado: mensagem de aviso, nada é alterado (RF07).
* Confirmar duas vezes seguidas: o segundo clique não reserva nada (RF07).
* Selecionar assentos, clicar em "Voltar", abrir a sessão de novo: a seleção foi descartada.
* Reservar na Sala 01 e abrir a Sala 02: os assentos reservados não aparecem como ocupados lá.
* Clicar na letra da fileira ou entre os assentos: nada acontece e não há erro no console.
* Total com 0 assentos mostra `0,00`; com 3 assentos mostra `84,00` (inteira) e `42,00` (meia) na Sala 01, e `108,00` (inteira) e `54,00` (meia) na Sala 02.

---

## 7. Acessibilidade dos assentos (versão 1.2.0)

**Objetivo:** quem usa leitor de tela deve saber qual é cada assento, em que estado ele está e perceber as mudanças.

| Situação | Lógica pretendida | Recursos JS previstos |
| :--- | :--- | :--- |
| Identificar o assento e seu estado | Na função `definirEstado`, escrever em cada assento um `aria-label` no formato "Assento A1, livre" (ou "selecionado", ou "ocupado"). O rótulo é atualizado sempre que o estado muda. | `setAttribute("aria-label", ...)`; concatenação de textos |
| Indicar que o assento ocupado não pode ser usado | Marcar `aria-disabled="true"` nos ocupados e `"false"` nos demais. O botão continua clicável, para a mensagem do RF03 ainda aparecer. | `setAttribute("aria-disabled", ...)` |
| Dar nome ao mapa | Marcar o mapa com `role="group"` e `aria-label="Mapa de assentos"`. | `setAttribute` |
| Anunciar mudanças | Criar uma região invisível com `aria-live="polite"`. Ao selecionar ou desmarcar, escrever "Assento A1 selecionado. Total: R$ 28,00". Ao trocar o tipo de ingresso, anunciar o novo total. | `createElement`, `appendChild`, `textContent`, função `anunciar(texto)` |
| Avisar erros e confirmações | A mensagem de erro (ex.: assento ocupado) usa `role="alert"`. Mensagens de sucesso usam `role="status"`. | `setAttribute("role", ...)` em `exibirMensagem` |
| Estado inicial | No carregamento da página, aplicar o estado e o rótulo em todos os assentos, inclusive os que já nascem ocupados. | `for` sobre os assentos + `definirEstado` |

**Testes sugeridos (executar antes de registrar):**

* Inspecionar um assento livre, um selecionado e um ocupado e conferir o `aria-label` e o `aria-disabled`.
* Navegar com a tecla Tab pelos assentos e confirmar que o leitor de tela (NVDA, Orca ou VoiceOver) lê número e estado.
* Selecionar e desmarcar um assento e conferir o aviso com o total.
* Clicar em um assento ocupado e conferir se o erro é lido.