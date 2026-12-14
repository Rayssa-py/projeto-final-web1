# Planejamento JavaScript

## 1. Identificação

* **Nome da aplicação:** CineMaranguape — Sistema Web de Seleção e Reserva de Lugares
* **Arquivo de implementação:** `scripts/script.js` (JavaScript puro, sem bibliotecas)
* **Responsável pelo planejamento e implementação JavaScript:** Leandro Willyan (`@le4ndror`)
* **Responsável pela revisão documental e validação final:** Rayssa Emelly (`@Rayssa-py`)
* **Data de criação:** 09/12/2026
* **Data da última atualização:** 14/12/2026

---

## 2. Análise do ponto de partida

Este planejamento foi elaborado a partir do `index.html` e do Documento de Requisitos Iniciais (DRI), sendo atualizado durante o desenvolvimento para acompanhar a evolução da aplicação.

Os elementos utilizados pelo JavaScript na versão final da aplicação estão apresentados na tabela abaixo:

| Elemento | Identificação no HTML | Uso no JavaScript |
| :--- | :--- | :--- |
| Telas | `#tela-catalogo`, `#tela-salas`, `#tela-reserva` (classe `.tela-etapa`) | Mostrar apenas uma tela por vez |
| Botões de filme | `.btn-ver-salas` com `data-filme` | Ler o filme escolhido |
| Título da tela de salas | `#titulo-filme-selecionado` | Exibir o filme escolhido |
| Botões de sala | `.btn-sala` com `data-sala` e `data-preco` | Ler a sessão e o preço da inteira |
| Informação da sessão | `#info-sessao-atual` | Exibir "Filme • Sala" |
| Botões de voltar | `#btn-voltar-catalogo`, `#btn-voltar-salas` | Retornar à tela anterior |
| Mapa de assentos | `.mapa-assentos`, com 40 botões `.assento` e `data-assento` (A1 a E8) | Selecionar e bloquear assentos |
| Estados do assento | Classes `livre`, `selecionado`, `ocupado` | Representar o estado de cada assento |
| Tipo de ingresso | `#tipo-ingresso` (`inteira` / `meia`) | Definir o preço unitário |
| Resumo | `#lista-assentos`, `#qtd-assentos`, `#valor-total` | Exibir os códigos dos assentos selecionados, a quantidade e o valor total |
| Mensagens | `#mensagem-reserva` | Avisos ao usuário |
| Ações | `#btn-confirmar`, `#btn-limpar` | Confirmar e limpar a seleção |

### Estado da aplicação (variáveis globais)

O estado fica em variáveis do JavaScript. O DOM serve para representar visualmente esse estado e apresentar as informações ao usuário.

| Variável (nome previsto) | Tipo | Finalidade |
| :--- | :--- | :--- |
| `filmeAtual` | Texto | Filme escolhido no catálogo |
| `salaAtual` | Texto | Sala/horário escolhido |
| `precoInteira` | Número | Preço da inteira da sala escolhida (vem de `data-preco`) |
| `assentosSelecionados` | Array de textos | Códigos selecionados e ainda não confirmados (ex.: `["B3", "B4"]`) |
| `ocupadosPorSessao` | Objeto | Para cada sessão (chave `"filme - sala"`), o array de assentos ocupados |

### Regras de negócio adotadas

* Um assento está em **um** estado por vez: `livre`, `selecionado` ou `ocupado`.
* O preço depende da sala: o valor da inteira vem de `data-preco` (Sala 01 = R$ 28,00 e Sala 02 = R$ 36,00) e a **meia-entrada custa 50% da inteira**.
* Cada sessão (filme + sala) tem sua própria ocupação. Reservar na Sala 01 não ocupa assentos da Sala 02.
* Ao sair da tela de reserva sem confirmar, a seleção é descartada por meio da reutilização da função `limparSelecao()`.
* Os assentos ocupados iniciais são definidos a partir dos assentos originalmente identificados como `ocupado` no HTML.
* Ao acessar uma sessão, o tipo de ingresso é reiniciado para inteira.
* A lista de assentos, a quantidade selecionada e o valor total são atualizados dinamicamente sempre que necessário.
* A confirmação de uma reserva sem assentos selecionados não é permitida.
* Os assentos ocupados permanecem inalterados durante a limpeza da seleção.
* As reservas são mantidas temporariamente durante a execução da aplicação, sem armazenamento permanente ou utilização de banco de dados.

---

## 3. Tabela de planejamento da equipe

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RF08** — Navegação entre telas | Clicar em "Ver Salas", em uma sala ou em "Voltar" | `.tela-etapa`, `.btn-ver-salas`, `.btn-sala`, `#btn-voltar-catalogo`, `#btn-voltar-salas`, `#titulo-filme-selecionado`, `#info-sessao-atual` | 1. Ao carregar, mostrar só o catálogo. Cada tela é escondida ou mostrada pela propriedade `hidden` e pela classe `ativa`.<br>2. Em "Ver Salas": ler `data-filme`, guardar em `filmeAtual`, escrever no título e mostrar a tela de salas.<br>3. Em uma sala: ler `data-sala` e `data-preco` (convertendo para número), guardar em `salaAtual` e `precoInteira`, atualizar `#info-sessao-atual`, preparar o mapa da sessão e mostrar a tela de reserva.<br>4. Em "Voltar" na tela de reserva: chamar `limparSelecao()` para descartar a seleção não confirmada e mostrar a tela anterior. | Função `mostrarTela(id)`; `querySelectorAll` + `forEach` + `addEventListener("click")`; `dataset`; `hidden`; `classList.add/remove`; `textContent`; `Number()`; `limparSelecao()` | Leandro Willyan |
| **RF02** — Selecionar e desmarcar assentos | Clicar em um assento livre ou já selecionado | `.mapa-assentos`, botões `.assento` com `data-assento` | 1. Escutar o clique no `.mapa-assentos` (delegação de eventos) e identificar o assento com `evento.target.closest(".assento")`. Se o clique não foi em um assento, ignorar.<br>2. Ler o código em `dataset.assento`.<br>3. Se estiver `selecionado`: voltar para `livre` e remover o código de `assentosSelecionados`.<br>4. Se estiver `livre`: passar para `selecionado` e adicionar o código ao array (sem duplicar).<br>5. Chamar `atualizarResumo()`. | Função `aoClicarNoAssento(evento)`; função `definirEstado(assento, estado)` (troca a classe e o `aria-pressed`); `closest`; `dataset`; `classList.contains/add/remove`; `if / else`; `push`, `filter`, `includes`, `sort` | Leandro Willyan |
| **RF03** — Impedir seleção de ocupados | Clicar em um assento ocupado | Botões `.assento.ocupado`, `#mensagem-reserva` | 1. Dentro de `aoClicarNoAssento`, **antes** de qualquer alteração, verificar se o assento tem a classe `ocupado`.<br>2. Se estiver ocupado: exibir uma mensagem informando que o assento está ocupado e encerrar a função com `return`, sem modificar o estado nem o array.<br>3. A verificação é feita no JS, sem depender exclusivamente do CSS ou do atributo `disabled`. | `classList.contains("ocupado")`; `if` com `return` antecipado; `textContent`; `setAttribute("aria-disabled", "true")` nos ocupados | Leandro Willyan |
| **RF06** — Painel de resumo | Selecionar ou desmarcar assentos | `#lista-assentos`, `#valor-total`, `#qtd-assentos` | Função `atualizarResumo()`, chamada sempre que a seleção ou o tipo de ingresso mudar.<br>1. Se o array estiver vazio, mostrar "Nenhum" e quantidade 0.<br>2. Senão, mostrar os códigos ordenados e separados por vírgula e a quantidade (`length`).<br>3. Atualizar o elemento `#qtd-assentos`, integrado ao HTML durante a correção do RF06.<br>4. Chamar `calcularTotal()` e exibir o valor. | Função `atualizarResumo()`; `join(", ")`; `length`; `sort`; `textContent`; operador ternário | Leandro Willyan |
| **RF05** — Tipo de ingresso | Trocar a opção no `<select>` | `#tipo-ingresso`, `#valor-total` | 1. Escutar o evento `change` do select.<br>2. Chamar `atualizarResumo()`, que lê `tipoIngresso.value`.<br>3. Preço unitário = `precoInteira` se `inteira`, ou `precoInteira / 2` se `meia`.<br>4. Reiniciar o tipo de ingresso para `inteira` ao acessar uma sessão. | `addEventListener("change")`; `.value`; função `obterPrecoUnitario()`; `if / else`; `prepararMapa()` | Leandro Willyan |
| **RF04** — Valor total em tempo real | Selecionar, desmarcar ou trocar o tipo de ingresso | `#valor-total` | 1. Total = quantidade de assentos × preço unitário.<br>2. Formatar em reais com duas casas e vírgula (ex.: `56,00`) usando `toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })`.<br>3. Exibir só o número, pois o "R$" já está no HTML.<br>4. Com 0 assentos, o total é `0,00`. | Função `calcularTotal()`; multiplicação; `toLocaleString`; `textContent` | Leandro Willyan |
| **RF07** — Confirmar reserva | Clicar em "Confirmar Reserva" | `#btn-confirmar`, `.assento`, `#mensagem-reserva`, resumo | 1. Se não houver assentos selecionados, exibir uma mensagem de aviso e parar.<br>2. Guardar uma cópia da lista e do total para a mensagem (antes de limpar).<br>3. Para cada assento selecionado: adicionar à lista de ocupados da sessão (`ocupadosPorSessao`) e mudar o estado para `ocupado`.<br>4. Esvaziar `assentosSelecionados`, chamar `atualizarResumo()` e exibir a mensagem de sucesso com assentos e total. | `addEventListener("click")`; `forEach`; `querySelector` com `[data-assento="..."]`; `push`; `[...array]` (cópia); `if`; `textContent` | Leandro Willyan |
| **RF07** — Limpar seleção | Clicar em "Limpar Seleção" | `#btn-limpar`, `.assento.selecionado` | 1. Percorrer os assentos do array e devolver cada um ao estado `livre`.<br>2. Esvaziar o array.<br>3. Chamar `atualizarResumo()` e exibir a mensagem correspondente.<br>4. Assentos ocupados não são alterados.<br>5. Reutilizar a função ao retornar da tela de reserva. | `forEach`; `definirEstado()`; `addEventListener("click")`; atribuição `assentosSelecionados = []`; `limparSelecao()` | Leandro Willyan |
| **RF01** — Reaplicar o mapa por sessão (apoio ao RF01) | Abrir uma sessão | `.assento` (40 botões), `#tipo-ingresso` | Função `prepararMapa()`, chamada ao entrar na reserva:<br>1. Inicializar a ocupação da sessão, caso ainda não exista em `ocupadosPorSessao`, considerando os assentos inicialmente ocupados.<br>2. Percorrer todos os `.assento`, deixando-os `livre` ou `ocupado` conforme a sessão.<br>3. Zerar `assentosSelecionados`.<br>4. Reiniciar o tipo de ingresso para `inteira`.<br>5. Atualizar o resumo e limpar a mensagem anterior. | `querySelectorAll(".assento")`; `forEach`; `includes`; objeto com chave `"filme - sala"`; `definirEstado()`; `.value`; `atualizarResumo()` | Leandro Willyan |

O RF01 corresponde principalmente à estruturação e organização do mapa em HTML e CSS. A lógica JavaScript descrita para esse requisito atua como apoio à atualização dos estados dos assentos conforme a sessão selecionada.

A integração do elemento `qtd-assentos` ao HTML foi realizada por Felipe Chen Fan, conforme registrado no commit `804c1e6`, em 13/12/2026.

**Revisão cruzada:** Rayssa Emelly é responsável pela conferência da integração entre os arquivos, pela revisão documental e pela validação dos requisitos por meio dos casos registrados no [Relatório de Validação e Testes](relatorio-testes.md).

### Funções previstas (visão geral)

| Função | Responsabilidade |
| :--- | :--- |
| `iniciar()` | Seleciona os elementos, registra os eventos e mostra o catálogo |
| `mostrarTela(id)` | Exibe apenas a tela indicada |
| `prepararMapa()` | Monta o estado visual do mapa para a sessão atual, reinicia a seleção e o tipo de ingresso |
| `aoClicarNoAssento(evento)` | Trata o clique (RF02 e RF03) |
| `definirEstado(assento, estado)` | Muda o assento para `livre`, `selecionado` ou `ocupado`, atualizando também seus atributos de acessibilidade |
| `obterPrecoUnitario()` | Retorna o preço da inteira ou da meia |
| `calcularTotal()` | Retorna quantidade × preço unitário |
| `atualizarResumo()` | Atualiza lista, quantidade e total na tela |
| `confirmarReserva()` | Confirma a reserva e atualiza a ocupação da sessão (RF07) |
| `limparSelecao()` | Limpa a seleção atual, preservando os assentos ocupados (RF07 e RF08) |
| `exibirMensagem(texto, tipo)` | Escreve em `#mensagem-reserva` (`sucesso` ou `erro`) |
| `anunciar(texto)` | Atualiza a região de avisos destinada aos leitores de tela |

### Ordem de implementação sugerida

O planejamento inicial estabeleceu a seguinte sequência de implementação, com commits descritivos relacionados aos requisitos funcionais:

1. Estrutura do `script.js`, `mostrarTela` e navegação (RF08).
2. Seleção e desmarcação (RF02) e bloqueio de ocupados (RF03).
3. Resumo com lista e quantidade (RF06).
4. Tipo de ingresso e total (RF05 e RF04).
5. Confirmar reserva e limpar seleção (RF07).
6. Ocupação separada por sessão (`prepararMapa`) e ajustes finais.

Durante o desenvolvimento, foram incorporadas melhorias complementares de acessibilidade, reinício do tipo de ingresso, reutilização da função de limpeza da seleção e integração do contador de assentos ao HTML.

---

## 4. Revisões

| Data | Requisito | Mudança | Motivo |
| :--- | :--- | :--- | :--- |
| 09/12/2026 | Todos | Primeira versão do planejamento | Cumprir a etapa de planejamento antes da implementação |
| 09/12/2026 | RF04, RF05 | Previsão inicial de preços fixos (inteira R$ 30,00 e meia R$ 15,00) para todas as salas, em vez de preço por sala | Manter coerência com a versão inicial do DRI |
| 10/12/2026 | RF08 | Inclusão do requisito de navegação entre as telas no DRI | Formalizar o fluxo de navegação previsto no planejamento JavaScript |
| 13/12/2026 | RF07, RF08 | Controle dos assentos ocupados separadamente por sessão (versão 1.0.0, commit `bcdf336`) | Impedir que uma reserva realizada em determinada sessão interfira na ocupação de outra |
| 13/12/2026 | RF04, RF05 | Retorno ao preço por sala (R$ 28,00 e R$ 36,00 na inteira) e meia-entrada equivalente a 50% da inteira (versão 1.1.0, commit `a76cc13`) | Manter o cálculo coerente com os preços apresentados no HTML |
| 13/12/2026 | RF02, RF03 | Inclusão de rótulos e avisos de acessibilidade nos assentos (versão 1.2.0, commit `4c9bfd1`) | Permitir que leitores de tela identifiquem o estado de cada assento |
| 13/12/2026 | RF05, RF08 | Ao entrar em uma sessão, o tipo de ingresso volta para inteira (versão 1.3.0, commit `a0fc735`). Na função `prepararMapa`, o valor do select recebe `"inteira"` antes de atualizar o resumo | Evitar que a escolha "meia" da sessão anterior continue valendo na nova sessão e altere o total sem o usuário perceber |
| 13/12/2026 | RF07, RF08 | No botão "Voltar" da tela de reserva, chamar a função `limparSelecao` em vez de apenas esvaziar o array (versão 1.4.0, commit `ecff758`) | Manter a consistência entre a seleção visual e lógica, além de evitar código repetido |
| 13/12/2026 | Todos | Atualização do planejamento JavaScript por Leandro Willyan (commit `1817094`) | Registrar a evolução das funcionalidades e das versões implementadas |
| 13/12/2026 | RF06 | Inclusão do elemento `qtd-assentos` no HTML por Felipe Chen Fan (commit `804c1e6`) | Corrigir a ausência da quantidade de assentos selecionados no painel de resumo |
| 14/12/2026 | RF06 | Reexecução do teste T08 por Rayssa Emelly | Confirmar o funcionamento da atualização dinâmica da quantidade de assentos após a correção |
| 14/12/2026 | Todos | Revisão documental final realizada por Rayssa Emelly | Atualizar o planejamento conforme a implementação, registrar a resolução das pendências e manter a coerência com o DRI e o relatório de testes |

As revisões preservam o planejamento original e registram as alterações realizadas durante a evolução da aplicação.

---

## 5. Pendências identificadas durante o planejamento e suas resoluções

Durante a análise inicial do projeto, foram identificadas inconsistências entre HTML, DRI, wireframe e planejamento JavaScript.

Essas pendências foram acompanhadas durante o desenvolvimento e tratadas pelos integrantes responsáveis.

| Nº | Pendência identificada inicialmente | Resolução | Situação |
| :--- | :--- | :--- | :--- |
| 01 | O requisito de navegação entre catálogo, salas e reserva ainda não estava presente no DRI. Também havia divergências na identificação dos requisitos no wireframe. | Inclusão do RF08 no DRI e atualização do wireframe conforme a organização da aplicação. | Resolvida |
| 02 | O DRI apresentava preços fixos de R$ 30,00 para inteira e R$ 15,00 para meia-entrada, enquanto o HTML apresentava preços diferentes por sala. | Atualização do DRI e do JavaScript para utilizar os valores de R$ 28,00 na Sala 01 e R$ 36,00 na Sala 02, com meia-entrada equivalente a 50% da inteira. | Resolvida |
| 03 | Ausência do elemento `qtd-assentos` no HTML, necessário para apresentar a quantidade de assentos selecionados no painel de resumo. | Inclusão do elemento no HTML por Felipe Chen Fan, registrada no commit `804c1e6` em 13/12/2026. Correção validada por Rayssa Emelly em 14/12/2026, durante a reexecução do teste T08. | Resolvida e validada |
| 04 | Necessidade de alinhar o funcionamento do atributo `hidden`, das classes dos estados dos assentos e das mensagens entre CSS e JavaScript. | Integração entre HTML, CSS e JavaScript, com funcionamento da navegação, dos estados dos assentos e das mensagens verificado durante os testes. | Resolvida nos cenários avaliados |
| 05 | Ausência dos arquivos CSS e JavaScript no pacote analisado durante o planejamento inicial. | Implementação e integração dos arquivos `style.css` e `scripts/script.js` ao projeto. | Resolvida |
| 06 | Divergência entre o nome do arquivo do wireframe registrado no README e o arquivo disponível inicialmente. | Organização dos arquivos `docs/wireframe.png` e `docs/wireframe-revisado.png`, com atualização das referências no README. | Resolvida |

### 5.1. Situação final das pendências

As seis pendências identificadas durante o planejamento inicial foram tratadas ao longo do desenvolvimento.

A correção relacionada ao RF06 foi confirmada por meio da reexecução do teste T08, que apresentou o resultado esperado.

Não foram identificadas pendências funcionais relacionadas aos requisitos definidos no DRI após a conclusão dos testes.

Os registros detalhados das correções, seus responsáveis, commits e resultados estão disponíveis no [Relatório de Validação e Testes](relatorio-testes.md).

---

## 6. Casos de atenção para os testes

Durante o planejamento, foram sugeridos os seguintes cenários para verificar a consistência da aplicação:

* Clicar em um assento ocupado várias vezes seguidas: o estado e o resumo não mudam (RF03).
* Clicar várias vezes consecutivas no mesmo assento: o estado permanece coerente e o código não aparece duplicado na lista (RF02).
* Selecionar assentos, trocar entre inteira e meia várias vezes e conferir o total (RF04 e RF05).
* Confirmar sem nenhum assento selecionado: mensagem de aviso, nada é alterado (RF07).
* Confirmar duas vezes seguidas: o segundo clique não reserva nada (RF07).
* Selecionar assentos, clicar em "Voltar" e abrir a sessão novamente: a seleção anterior deve ser descartada.
* Reservar na Sala 01 e abrir a Sala 02: os assentos reservados não devem aparecer como ocupados na outra sessão.
* Clicar na letra da fileira ou entre os assentos: nenhuma seleção deve ser realizada e não deve ocorrer erro de execução JavaScript.
* Total com 0 assentos mostra `0,00`; com 3 assentos mostra `84,00` (inteira) e `42,00` (meia) na Sala 01, e `108,00` (inteira) e `54,00` (meia) na Sala 02.
* Selecionar dois assentos, desmarcar um e limpar a seleção: o contador deve apresentar corretamente as quantidades 2, 1 e 0 (RF06).
* Selecionar meia-entrada, retornar à seleção de salas e acessar uma sessão: o tipo de ingresso deve retornar para inteira (RF05 e RF08).

Esses cenários representam sugestões elaboradas durante o planejamento. Os procedimentos efetivamente executados e seus respectivos resultados estão registrados no [Relatório de Validação e Testes](relatorio-testes.md).

### 6.1. Resultado da validação final

A validação da aplicação foi realizada nos dias 13 e 14 de dezembro de 2026.

| Indicador | Resultado |
| :--- | :---: |
| Total de casos de teste definidos no relatório | 22 |
| Testes aprovados na primeira execução | 21 |
| Testes inicialmente reprovados | 1 |
| Falhas corrigidas e validadas | 1 |
| Testes aprovados ao final da validação | 22 |
| Requisitos funcionais atendidos | 8 de 8 |
| Requisitos técnicos atendidos | 3 de 3 |
| Taxa de aprovação final | **100%** |

A falha identificada durante a validação estava relacionada à ausência do contador de assentos selecionados no painel de resumo (RF06).

Após a integração do elemento `qtd-assentos` ao HTML, o teste correspondente foi executado novamente e aprovado.

Os resultados apresentados correspondem aos casos efetivamente registrados no relatório de testes, não representando a aprovação automática de todos os cenários sugeridos neste planejamento.

---

## 7. Acessibilidade dos assentos (versão 1.2.0)

**Objetivo:** permitir que usuários de leitores de tela identifiquem cada assento, seu estado e as alterações realizadas durante a seleção.

| Situação | Lógica pretendida | Recursos JS previstos |
| :--- | :--- | :--- |
| Identificar o assento e seu estado | Na função `definirEstado`, escrever em cada assento um `aria-label` no formato "Assento A1, livre" (ou "selecionado", ou "ocupado"). O rótulo é atualizado sempre que o estado muda. | `setAttribute("aria-label", ...)`; concatenação de textos |
| Indicar que o assento ocupado não pode ser usado | Marcar `aria-disabled="true"` nos ocupados e `"false"` nos demais. O botão continua recebendo cliques para que a mensagem do RF03 possa ser apresentada, sem permitir sua seleção. | `setAttribute("aria-disabled", ...)` |
| Dar nome ao mapa | Marcar o mapa com `role="group"` e `aria-label="Mapa de assentos"`. | `setAttribute` |
| Anunciar mudanças | Criar uma região invisível com `aria-live="polite"`. Ao selecionar ou desmarcar, escrever uma mensagem informando o assento e o total, como "Assento A1 selecionado. Total: R$ 28,00". Ao trocar o tipo de ingresso, anunciar o novo total. | `createElement`, `appendChild`, `textContent`, função `anunciar(texto)` |
| Avisar erros e confirmações | A mensagem de erro (ex.: assento ocupado) usa `role="alert"`. Mensagens de sucesso usam `role="status"`. | `setAttribute("role", ...)` em `exibirMensagem` |
| Estado inicial | No carregamento da página, aplicar o estado e o rótulo em todos os assentos, inclusive os que já nascem ocupados. | `for` sobre os assentos + `definirEstado` |

As melhorias de acessibilidade foram registradas por Leandro Willyan no commit `4c9bfd1`, em 13/12/2026, correspondente à versão 1.2.0.

### Testes complementares sugeridos

* Inspecionar um assento livre, um selecionado e um ocupado e conferir o `aria-label` e o `aria-disabled`.
* Navegar com a tecla Tab pelos assentos e verificar se o leitor de tela (NVDA, Orca ou VoiceOver) identifica o número e o estado.
* Selecionar e desmarcar um assento e conferir o aviso com o total.
* Clicar em um assento ocupado e verificar se a mensagem de erro é anunciada.

Esses procedimentos permanecem registrados como sugestões de testes complementares de acessibilidade. Não foi registrada uma validação específica com leitores de tela no relatório de testes.

---

## 8. Considerações finais

O planejamento JavaScript orientou a implementação das funcionalidades interativas da aplicação CineMaranguape, estabelecendo as regras de negócio, os elementos HTML utilizados, as variáveis, as funções e os eventos necessários ao funcionamento do sistema.

Durante o desenvolvimento, o planejamento foi atualizado para acompanhar as alterações realizadas na aplicação, incluindo:

* Controle dos assentos ocupados separadamente por sessão.
* Cálculo dos valores conforme os preços de cada sala.
* Melhorias de acessibilidade.
* Reinício do tipo de ingresso ao acessar uma sessão.
* Reutilização da função de limpeza da seleção.
* Integração do contador de assentos selecionados ao painel de resumo.
* Resolução das pendências identificadas durante o planejamento inicial.

A implementação das funcionalidades JavaScript foi realizada por Leandro Willyan, utilizando JavaScript puro, conforme o requisito técnico RT03.

A revisão documental final foi realizada por Rayssa Emelly, preservando a autoria do planejamento original e mantendo a coerência entre os documentos do projeto.

Os resultados registrados no relatório de testes confirmaram o atendimento aos oito requisitos funcionais e aos três requisitos técnicos definidos no DRI, com aprovação final dos 22 casos de teste executados.

### Documentos relacionados

* [Documento de Requisitos Iniciais (DRI)](DRI.md)
* [Wireframe original](wireframe.png)
* [Wireframe revisado](wireframe-revisado.png)
* [Relatório de Validação e Testes](relatorio-testes.md)
* [README do projeto](../README.md)

---

**Responsável pelo planejamento e implementação JavaScript:** Leandro Willyan (`@le4ndror`)

**Responsável pela revisão documental e validação final:** Rayssa Emelly (`@Rayssa-py`)

**Instituição:** Instituto Federal do Ceará — Campus Maranguape

**Disciplina:** Desenvolvimento WEB I

**Professor:** Thomaz Maia

**Data da revisão final:** 14/12/2026
