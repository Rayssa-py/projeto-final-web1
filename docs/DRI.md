# Documento de Requisitos Iniciais (DRI)

## 1. Identificação

* **Nome da aplicação:** CineMaranguape — Sistema Web de Seleção e Reserva de Lugares
* **Contexto escolhido:** Cinema (Simulação de reserva de assentos em salas de exibição)
* **Data de criação:** 08/12/2026
* **Data da última atualização:** 14/12/2026

| Nome do integrante | Usuário do GitHub | Responsabilidade principal |
| :--- | :--- | :--- |
| Rayssa Emelly | `@Rayssa-py` | Planejamento, documentação, wireframe, integração, publicação, validação e testes |
| Felipe Chen Fan | `@felipechen14-droid` | Estruturação semântica em HTML (`RT01`) |
| John Keyrrison | `@JKeyrrison` | Estilização, layout e mapa de lugares em CSS (`RT02`) |
| Leandro Willyan | `@le4ndror` | Planejamento, lógica e interatividade em JavaScript (`RT03`) |

---

## 2. Descrição da aplicação

O **CineMaranguape** é uma aplicação web interativa que simula o processo de escolha e reserva de poltronas em sessões de cinema diretamente pelo navegador. O sistema é voltado para espectadores que desejam consultar os filmes em cartaz, escolher uma sala e horário, visualizar a disposição dos assentos, verificar quais lugares estão livres ou ocupados e selecionar suas poltronas de preferência.

Na aplicação, o usuário pode visualizar o mapa completo da sala, clicar nos assentos disponíveis para marcá-los ou desmarcá-los, alternar o tipo de ingresso (Inteira ou Meia-entrada), acompanhar em tempo real os códigos dos lugares escolhidos, a quantidade de assentos selecionados e o valor total da reserva, além de confirmar a reserva ou limpar a seleção atual.

A aplicação funciona como uma simulação, sem realização de pagamentos, autenticação, utilização de banco de dados ou armazenamento permanente das reservas.

---

## 3. Requisitos funcionais

| ID | Descrição | Envolve JS? |
| :--- | :--- | :--- |
| **RF01** | Apresentar um mapa de lugares identificados individualmente por fileira e número (ex.: A1 a E8). | Não (HTML/CSS) |
| **RF02** | Permitir selecionar e desmarcar lugares disponíveis por meio de cliques. | Sim |
| **RF03** | Impedir a seleção de lugares previamente ocupados, mantendo seu estado inalterado. | Sim |
| **RF04** | Calcular e exibir em tempo real o valor total da reserva conforme a quantidade de assentos selecionados e o tipo de ingresso. | Sim |
| **RF05** | Permitir ao usuário selecionar o tipo de ingresso (inteira conforme a sessão: R$ 28,00 ou R$ 36,00; meia-entrada: 50% do valor da inteira), atualizando o cálculo dinamicamente. | Sim |
| **RF06** | Exibir um painel de resumo atualizado dinamicamente com a lista dos códigos dos assentos selecionados e a quantidade total. | Sim |
| **RF07** | Disponibilizar um botão "Confirmar Reserva", que altera os assentos selecionados para ocupados e reinicia o resumo, e um botão "Limpar Seleção", que permite cancelar a seleção atual. | Sim |
| **RF08** | Permitir a navegação entre as telas de catálogo de filmes, seleção de sala e horário e mapa de reserva, mantendo o contexto da sessão selecionada. | Sim |

Todos os requisitos funcionais foram implementados e validados durante os testes realizados nos dias 13 e 14 de dezembro de 2026.

Os procedimentos e resultados estão registrados no [Relatório de Validação e Testes](relatorio-testes.md).

---

## 4. Requisitos técnicos

| ID | Tecnologia | Requisito |
| :--- | :--- | :--- |
| **RT01** | HTML | Utilizar tags semânticas para estruturar e organizar a página. |
| **RT02** | CSS | Utilizar **Flexbox** na construção e organização do mapa de lugares. |
| **RT03** | JavaScript | Implementar toda a lógica de funcionamento e interatividade utilizando JavaScript puro. |

A aplicação deverá utilizar arquivos HTML, CSS e JavaScript separados, respeitando as boas práticas de organização dos recursos, indentação e utilização de nomes significativos para variáveis, funções, classes e identificadores.

Não serão utilizados frameworks ou bibliotecas externas de CSS e JavaScript.

Os três requisitos técnicos foram atendidos e validados por meio da inspeção dos arquivos e dos testes realizados no navegador.

---

## 5. Decisões iniciais da equipe

| Questão | Decisão |
| :--- | :--- |
| **Quantos lugares haverá no mapa?** | 40 lugares no total, divididos em 5 fileiras com 8 assentos cada. |
| **Como serão identificados?** | Por letras para as fileiras (A, B, C, D, E), seguidas do número da coluna (1 a 8), formando códigos individuais como `A1`, `B4` e `E8`. |
| **Como serão organizados?** | Em fileiras horizontais alinhadas com Flexbox (`display: flex`), posicionadas abaixo de uma representação visual da tela do cinema. |
| **Como o usuário identificará os estados dos lugares?** | Por meio da diferenciação visual por cores e de uma legenda na interface: **Disponível** (verde), **Selecionado** (laranja) e **Ocupado** (vermelho escuro). |
| **Quais informações serão apresentadas na página?** | Nome do cinema, catálogo de filmes, informações da sala e horário, legenda dos estados dos assentos, mapa interativo, seletor de tipo de ingresso, lista de assentos selecionados, quantidade, valor total em reais (R$) e botões de ação. |
| **Quais serão os valores dos ingressos?** | Sala 01: inteira de R$ 28,00 e meia-entrada de R$ 14,00. Sala 02: inteira de R$ 36,00 e meia-entrada de R$ 18,00. |
| **Como serão armazenadas as reservas?** | As reservas serão mantidas temporariamente durante a execução da aplicação, sem banco de dados ou armazenamento permanente. |
| **Como serão controlados os assentos ocupados?** | O JavaScript verificará o estado de cada assento, impedindo a seleção daqueles que estiverem ocupados. Os lugares ocupados serão controlados separadamente por sessão. |

### 5.1. Decisões complementares durante o desenvolvimento

Durante a evolução do projeto, foram incorporadas melhorias à interface e à lógica de funcionamento:

- Organização do rodapé utilizando Flexbox.
- Refinamento da representação visual dos assentos e da legenda.
- Melhorias na apresentação das telas e das mensagens da aplicação.
- Inclusão de atributos de acessibilidade para identificação dos assentos e de seus estados por leitores de tela.
- Reinício do tipo de ingresso para inteira ao acessar uma sessão.
- Limpeza da seleção atual ao retornar da tela de reserva para a seleção de salas.
- Integração do contador de assentos selecionados ao painel de resumo, utilizando o identificador `qtd-assentos` no HTML, associado à atualização dinâmica realizada pelo JavaScript.

Essas melhorias e correções complementam os requisitos funcionais existentes, sem alterar os requisitos obrigatórios estabelecidos para o projeto.

---

## 6. Histórico de alterações

| Data | Alteração realizada | Motivo |
| :--- | :--- | :--- |
| 03/12/2026 | Criação do repositório público, convite aos colaboradores da equipe e publicação do `README.md` inicial. | Iniciar o projeto no prazo estabelecido e formalizar a divisão de papéis entre os integrantes. |
| 08/12/2026 | Criação da primeira versão válida do DRI com requisitos funcionais, técnicos e decisões de layout. | Formalizar o escopo do projeto e registrar as decisões da equipe. |
| 08/12/2026 | Definição oficial do nome da aplicação como **CineMaranguape** e escolha dos três filmes em cartaz na vitrine inicial. | Manter coerência entre o Documento de Requisitos e a estrutura HTML implementada. |
| 10/12/2026 | Inclusão do requisito `RF08` (navegação entre etapas) no DRI. | Alinhar o documento de requisitos com a estrutura HTML e o planejamento JavaScript da equipe. |
| 13/12/2026 | Revisão dos preços dos ingressos conforme as sessões. | Adequar os requisitos `RF04` e `RF05` aos valores utilizados na implementação JavaScript. |
| 13/12/2026 | Revisão das cores dos estados dos assentos e das informações previstas no painel de resumo. | Manter a documentação coerente com a interface e os requisitos funcionais da aplicação. |
| 13/12/2026 | Atualização do wireframe, preservando a versão original no repositório. | Registrar a evolução da organização visual da aplicação. |
| 13/12/2026 | Ajuste do posicionamento do rodapé utilizando Flexbox. | Melhorar a organização vertical da página. |
| 13/12/2026 | Refinamento da representação visual dos assentos e da legenda. | Facilitar a identificação dos lugares e de seus respectivos estados (`RF01`, `RF02` e `RF03`). |
| 13/12/2026 | Ajustes na apresentação das telas e na estilização das mensagens da aplicação. | Melhorar a organização da interface, a navegação e a apresentação das mensagens de reserva (`RF07` e `RF08`). |
| 13/12/2026 | Inclusão de recursos de acessibilidade nos assentos. | Facilitar a identificação dos lugares e de seus estados por leitores de tela (`RF02` e `RF03`). |
| 13/12/2026 | Reinício do tipo de ingresso para inteira ao acessar uma sessão. | Evitar que o tipo de ingresso selecionado anteriormente interfira no cálculo de uma nova reserva (`RF05` e `RF08`). |
| 13/12/2026 | Reutilização da função de limpeza da seleção ao retornar da tela de reserva. | Manter a consistência entre os estados visuais dos assentos e a lógica da aplicação (`RF07` e `RF08`). |
| 13/12/2026 | Revisão do planejamento JavaScript para registrar as melhorias implementadas. | Acompanhar a evolução das funcionalidades e manter a coerência entre planejamento e implementação. |
| 13/12/2026 | Retirada da previsão de cursor bloqueado nos assentos ocupados. | Adequar a documentação ao CSS implementado, preservando o bloqueio de seleção realizado pelo JavaScript (`RF03`). |
| 13/12/2026 | Revisão dos requisitos técnicos e atualização das responsabilidades dos integrantes. | Manter a documentação de acordo com as exigências do professor e com a divisão de tarefas da equipe. |
| 13/12/2026 | Publicação da aplicação no GitHub Pages e atualização do endereço no README. | Disponibilizar a aplicação para acesso e avaliação diretamente pelo navegador. |
| 13/12/2026 | Execução dos testes funcionais por Rayssa e identificação da ausência do contador de assentos no painel de resumo. | Verificar o atendimento aos requisitos funcionais e identificar a pendência relacionada ao `RF06`. |
| 13/12/2026 | Inclusão do elemento `qtd-assentos` no arquivo `index.html`, realizada por Felipe e registrada no commit `804c1e6`. | Corrigir a ausência da quantidade de assentos selecionados e atender integralmente ao requisito `RF06`. |
| 14/12/2026 | Reexecução do teste T08 por Rayssa após a correção do HTML. | Confirmar a atualização dinâmica da quantidade de assentos selecionados e validar a correção do `RF06`. |
| 14/12/2026 | Conclusão dos testes funcionais, técnicos e complementares. | Confirmar o atendimento aos oito requisitos funcionais e aos três requisitos técnicos definidos no DRI. |
| 14/12/2026 | Atualização final do README e do DRI conforme os resultados da validação. | Consolidar a documentação e registrar a conclusão dos requisitos do projeto. |

Ao final da validação, os 22 casos de teste foram aprovados, considerando a correção e a reexecução do teste relacionado ao contador de assentos.

Os resultados detalhados estão registrados no [Relatório de Validação e Testes](relatorio-testes.md).
