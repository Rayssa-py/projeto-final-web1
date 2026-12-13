# Documento de Requisitos Iniciais (DRI)

## 1. Identificação
* **Nome da aplicação:** CineMaranguape — Sistema Web de Seleção e Reserva de Lugares
* **Contexto escolhido:** Cinema (Simulação de reserva de assentos em sala de exibição)
* **Data de criação:** 08/12/2026
* **Data da última atualização:** 13/12/2026 (revisão proposta)

| Nome do integrante | Usuário do GitHub | Responsabilidade principal |
| :--- | :--- | :--- |
| Rayssa Emelly | `@Rayssa-py` | Planejamento, integração, validação e testes |
| Felipe Chen Fan | `@felipechen14-droid` | Estruturação semântica em HTML (`RT01`) |
| John Keyrrison | `@JKeyrrison` | Estilização, layout e mapa de lugares em CSS (`RT02`) |
| Leandro Willyan | `@le4ndror` | Lógica, interatividade e requisitos em JavaScript (`RT03`) |

---

## 2. Descrição da aplicação
O **CineMaranguape** é uma aplicação web interativa que simula o processo de escolha e reserva de poltronas em uma sala de cinema diretamente pelo navegador. O sistema é voltado para espectadores que desejam visualizar a disposição dos assentos de uma sessão, verificar quais lugares estão livres ou ocupados e selecionar suas poltronas de preferência.

Na aplicação, o usuário poderá visualizar o mapa completo da sala, clicar nos assentos disponíveis para marcá-los ou desmarcá-los, alternar o tipo de ingresso (Inteira ou Meia-entrada), acompanhar em tempo real os códigos dos lugares escolhidos e o valor total da compra, além de confirmar a reserva ou limpar a seleção atual.

---

## 3. Requisitos funcionais

| ID | Descrição | Envolve JS? |
| :--- | :--- | :--- |
| **RF01** | Apresentar um mapa de lugares identificados individualmente por fileira e número (ex: A1 a E8). | Não (HTML/CSS) |
| **RF02** | Permitir selecionar e desmarcar lugares disponíveis por meio de cliques. | Sim |
| **RF03** | Impedir a seleção de lugares previamente ocupados, mantendo seu estado inalterado. | Sim |
| **RF04** | Calcular e exibir em tempo real o valor total da compra conforme a quantidade de assentos selecionados e o tipo de ingresso. | Sim |
| **RF05** | Permitir ao usuário selecionar o tipo de ingresso (inteira conforme a sessão: R$ 28,00 ou R$ 36,00; meia-entrada: 50% da inteira), atualizando o cálculo dinamicamente. | Sim |
| **RF06** | Exibir um painel de resumo atualizado dinamicamente com a lista dos códigos dos assentos selecionados e a quantidade total. | Sim |
| **RF07** | Disponibilizar um botão "Confirmar Reserva" que altera os assentos selecionados para ocupados e reinicia o resumo, e um botão "Limpar Seleção". | Sim |
| **RF08** | Permitir a navegação entre as telas de catálogo de filmes, seleção de sala/horário e mapa de reserva, mantendo o contexto selecionado. | Sim |
---

## 4. Requisitos técnicos

| ID | Tecnologia | Requisito |
| :--- | :--- | :--- |
| **RT01** | HTML | Utilizar tags semânticas (`<header>`, `<main>`, `<section>`, `<aside>`, `<footer>`) para estruturar e organizar a página. |
| **RT02** | CSS | Utilizar **Flexbox** na construção, alinhamento e organização das fileiras do mapa de lugares e do layout geral. |
| **RT03** | JavaScript | Implementar toda a lógica de funcionamento, manipulação do DOM, eventos e cálculos em JavaScript puro (sem frameworks). |

---

## 5. Decisões iniciais da equipe

| Questão | Decisão |
| :--- | :--- |
| **Quantos lugares haverá no mapa?** | 40 lugares no total, divididos em 5 fileiras com 8 assentos cada. |
| **Como serão identificados?** | Por letras para as fileiras (A, B, C, D, E) seguidas do número da coluna (1 a 8), formando códigos individuais como `A1`, `B4`, `E8`. |
| **Como serão organizados?** | Em fileiras horizontais alinhadas com Flexbox (`display: flex`), posicionadas abaixo de uma representação visual da "Tela do Cinema". |
| **Como o usuário identificará os estados dos lugares?** | Por meio de diferenciação visual por cores e uma legenda fixa na interface: **Disponível** (verde), **Selecionado** (laranja) e **Ocupado** (vermelho escuro com cursor bloqueado). |
| **Quais informações serão apresentadas na página?** | Nome do cinema, dados fictícios do filme/sessão, legenda de status dos assentos, mapa interativo, seletor de tipo de ingresso, lista de assentos selecionados, quantidade, valor total em reais (R$) e botões de ação. |
---

## 6. Histórico de alterações

| Data | Alteração realizada | Motivo |
| :--- | :--- | :--- |
| 03/12/2026 | Criação do repositório público, convite aos colaboradores da equipe e publicação do `README.md` inicial. | Iniciar o projeto no prazo estabelecido e formalizar a divisão de papéis entre os integrantes. |
| 08/12/2026 | Criação da primeira versão válida do DRI com requisitos funcionais, técnicos e decisões de layout. | Formalizar o escopo do projeto e alinhar a equipe antes da implementação. |
| 08/12/2026 | Definição oficial do nome da aplicação como **CineMaranguape** e escolha dos três filmes em cartaz na vitrine inicial. | Manter coerência entre o Documento de Requisitos e a estrutura HTML implementada. |
| 10/12/2026 | Inclusão do requisito `RF08` (navegação entre etapas) no DRI. | Alinhar o documento de requisitos com a estrutura HTML e o planejamento JavaScript da equipe. |
| 13/12/2026 | Revisão proposta: preços por sessão, cores, quantidade e wireframe. | Alinhar documentação e implementação. |
