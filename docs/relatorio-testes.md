# Relatório de Validação e Testes

**Aplicação:** CineMaranguape — Sistema Web de Seleção e Reserva de Lugares

**Período de realização dos testes:** 13/12/2026 a 14/12/2026

**Data da última atualização:** 14/12/2026

**Responsável pela validação:** Rayssa Emelly (`@Rayssa-py`)

**Ambiente de validação:** Ubuntu, navegador Mozilla Firefox e aplicação publicada no GitHub Pages.

**Endereço da aplicação:** https://rayssa-py.github.io/projeto-final-web1/

## 1. Objetivo

Este relatório tem como objetivo registrar a validação dos requisitos funcionais e técnicos definidos no Documento de Requisitos Iniciais (DRI), verificando se o comportamento da aplicação corresponde ao planejamento realizado pela equipe.

Os testes abrangem a seleção e desmarcação de assentos, o bloqueio de lugares ocupados, os cálculos dos valores das reservas, a atualização do painel de resumo, a confirmação de reservas e a navegação entre as telas.

Também foram consideradas situações inesperadas e limites de utilização, com o objetivo de verificar a consistência da aplicação.

A validação foi realizada por meio de testes manuais no navegador e inspeção dos arquivos HTML, CSS e JavaScript, com auxílio de inteligência artificial na organização dos procedimentos, análise dos códigos e documentação dos resultados.

---

## 2. Registro dos testes da equipe

### Classificação dos resultados

- **Aprovado:** o resultado obtido corresponde ao esperado.
- **Reprovado:** o resultado obtido apresenta divergências em relação ao esperado.
- **Não executado:** o teste ainda não foi realizado.

### Testes funcionais

| ID | RF | Data | Procedimento | Resultado esperado | Resultado obtido | Situação | Responsável |
|---|---|---|---|---|---|---|---|
| T01 | RF08 | 13/12/2026 | Abrir a aplicação. | Exibir o catálogo inicial com os três filmes e suas respectivas imagens. | Os três filmes, suas imagens e os botões foram exibidos corretamente. Somente o catálogo inicial estava visível. | Aprovado | Rayssa Emelly |
| T02 | RF01 | 13/12/2026 | Selecionar um filme e acessar a primeira sessão. | Exibir 40 assentos identificados individualmente de A1 a E8, sem identificações duplicadas. | Foram exibidos 40 assentos, organizados em cinco fileiras de oito lugares, com identificações únicas. | Aprovado | Rayssa Emelly |
| T03 | RF02 | 13/12/2026 | Clicar no assento disponível A1. | O assento passa para o estado selecionado e altera sua cor para laranja. | O assento A1 foi selecionado e passou da cor verde para laranja. | Aprovado | Rayssa Emelly |
| T04 | RF02 | 13/12/2026 | Clicar novamente no assento A1. | O assento retorna ao estado disponível, identificado pela cor verde. | O assento A1 foi desmarcado e retornou à cor verde. | Aprovado | Rayssa Emelly |
| T05 | RF03 | 13/12/2026 | Clicar em um assento previamente ocupado. | O assento permanece ocupado e não é incluído na seleção. | O assento permaneceu ocupado e não foi incluído na seleção. | Aprovado | Rayssa Emelly |
| T06 | RF04 | 13/12/2026 | Selecionar A1 e A2 na Sala 01 com ingresso inteira. | Exibir o valor total de R$ 56,00. | O valor total exibido foi de R$ 56,00. | Aprovado | Rayssa Emelly |
| T07 | RF05 | 13/12/2026 | Alterar o tipo de ingresso para meia-entrada, mantendo dois assentos selecionados na Sala 01. | Atualizar o valor total para R$ 28,00. | O valor total foi atualizado corretamente para R$ 28,00. | Aprovado | Rayssa Emelly |
| T08 | RF06 | 13/12/2026 | Selecionar dois assentos disponíveis. | Exibir os códigos dos dois assentos e a quantidade total igual a 2 no painel de resumo. | Os códigos A1 e A2 foram exibidos corretamente, mas a quantidade de assentos selecionados não foi apresentada. | Reprovado — corrigido posteriormente | Rayssa Emelly |
| T09 | RF07 | 13/12/2026 | Confirmar a reserva dos assentos selecionados. | Alterar os assentos selecionados para ocupados, reiniciar o resumo e exibir uma mensagem de confirmação. | Os assentos A1 e A2 passaram para o estado ocupado, o resumo foi reiniciado e a mensagem de confirmação foi exibida. | Aprovado | Rayssa Emelly |
| T10 | RF07 | 13/12/2026 | Tentar confirmar uma reserva sem selecionar assentos. | Impedir a confirmação e apresentar uma mensagem de aviso. | A aplicação apresentou um aviso e impediu a confirmação de uma reserva vazia. | Aprovado | Rayssa Emelly |
| T11 | RF02 | 13/12/2026 | Clicar dez vezes consecutivas em um assento inicialmente disponível. | O assento retorna ao estado disponível, sem duplicações na seleção. | O assento B1 retornou ao estado disponível, sem duplicações na seleção e com o total zerado. | Aprovado | Rayssa Emelly |
| T12 | RF07 | 13/12/2026 | Selecionar assentos disponíveis e clicar em "Limpar Seleção". | Os assentos selecionados retornam ao estado disponível, os ocupados permanecem inalterados e o resumo é reiniciado. | Os assentos B1 e B2 retornaram ao estado disponível, A1 e A2 permaneceram ocupados e o resumo foi reiniciado. | Aprovado | Rayssa Emelly |
| T13 | RF05/RF08 | 13/12/2026 | Selecionar meia-entrada, retornar à seleção de salas e acessar outra sessão. | A nova sessão é exibida com o tipo de ingresso reiniciado para inteira e sem a seleção anterior. | A nova sessão foi exibida com ingresso inteira, sem assentos selecionados e com o valor total zerado. | Aprovado | Rayssa Emelly |
| T14 | RF04/RF05 | 13/12/2026 | Selecionar um assento na Sala 02 com ingresso inteira. | Exibir o valor total de R$ 36,00. | O valor total exibido foi de R$ 36,00. | Aprovado | Rayssa Emelly |
| T15 | RF05 | 13/12/2026 | Alterar o ingresso da Sala 02 para meia-entrada. | Atualizar o valor total de um assento para R$ 18,00. | O valor total foi atualizado corretamente para R$ 18,00. | Aprovado | Rayssa Emelly |
| T16 | RF07/RF08 | 13/12/2026 | Confirmar uma reserva, acessar outra sessão e retornar à sessão anterior. | Os assentos reservados permanecem ocupados na sessão correspondente durante a execução da aplicação. | Ao retornar à Sala 01 do primeiro filme, os assentos A1 e A2 permaneceram ocupados. | Aprovado | Rayssa Emelly |
| T17 | RF08 | 13/12/2026 | Retornar ao catálogo e selecionar outro filme. | Exibir as informações do novo filme e permitir a seleção de sua sessão. | As informações do novo filme foram exibidas corretamente, sem transferir as reservas realizadas na sessão anterior. | Aprovado | Rayssa Emelly |

### Testes técnicos e complementares

| ID | RF/RT | Data | Procedimento | Resultado esperado | Resultado obtido | Situação | Responsável |
|---|---|---|---|---|---|---|---|
| T18 | RT01 | 13/12/2026 | Inspecionar a estrutura do arquivo HTML. | Identificar a utilização de tags semânticas na organização da página. | Foram identificadas as tags `header`, `main`, `section`, `article`, `nav`, `aside` e `footer`, utilizadas de acordo com suas finalidades. | Aprovado | Rayssa Emelly (com auxílio de IA) |
| T19 | RT02 | 14/12/2026 | Inspecionar o CSS responsável pela organização do mapa de assentos. | Identificar a utilização de Flexbox na organização das fileiras e dos lugares. | Foi identificada a utilização de `display: flex` nas classes responsáveis pelo mapa de assentos e pelas fileiras. | Aprovado | Rayssa Emelly (com auxílio de IA) |
| T20 | RT03 | 14/12/2026 | Inspecionar o JavaScript e verificar o console do navegador durante a utilização da aplicação. | Identificar a utilização de JavaScript puro e ausência de erros de execução durante os testes. | Não foram identificados erros de execução JavaScript durante os testes. Foi observada uma resposta HTTP 404 referente ao favicon. | Aprovado | Rayssa Emelly (com auxílio de IA) |
| T21 | Layout | 14/12/2026 | Navegar entre as telas do catálogo, seleção de salas e reserva. | O rodapé permanece após o conteúdo, sem sobreposição dos elementos da interface. | O rodapé apresentou posicionamento adequado durante a navegação entre as telas testadas. | Aprovado | Rayssa Emelly |
| T22 | Publicação | 13/12/2026 | Acessar a aplicação pelo GitHub Pages e realizar uma reserva simulada. | Carregar corretamente as imagens, os estilos e as funcionalidades JavaScript. | A aplicação publicada carregou corretamente os recursos necessários ao seu funcionamento e permitiu a realização de reservas simuladas. | Aprovado | Rayssa Emelly |

### Situações inesperadas e limites

Os testes T10 e T11 foram definidos para verificar situações de utilização que poderiam comprometer a consistência da aplicação:

- **T10:** tentativa de confirmar uma reserva sem selecionar assentos. A aplicação impediu a operação e apresentou uma mensagem de aviso.
- **T11:** realização de dez cliques consecutivos no mesmo assento. A aplicação manteve corretamente a alternância entre os estados disponível e selecionado, sem duplicações.

Os dois testes foram aprovados, demonstrando que a aplicação mantém o comportamento esperado nas situações verificadas.

---

## 3. Problemas identificados e correções

Durante a revisão dos arquivos, da documentação e a execução dos testes, foram identificados pontos de integração e melhorias necessárias.

A ausência do contador de assentos foi confirmada durante a execução do teste T08. Os demais pontos foram identificados durante a revisão da implementação e posteriormente validados.

| Teste relacionado | Problema identificado | Causa | Correção realizada | Responsável pela correção | Situação | Commit |
|---|---|---|---|---|---|---|
| T08 | Ausência da quantidade de assentos no painel de resumo. | O elemento `qtd-assentos`, utilizado pelo JavaScript, não estava presente no HTML. | Inclusão do elemento `qtd-assentos` no painel de resumo, registrada em 13/12/2026 e validada em 14/12/2026. | Felipe Chen Fan | Corrigido e validado | `804c1e6` |
| T13 | Possibilidade de manter o tipo de ingresso selecionado anteriormente ao acessar outra sessão. | O tipo de ingresso não era reiniciado na preparação do mapa. | Reinício do tipo de ingresso para inteira ao acessar uma sessão. | Leandro Willyan | Corrigido e validado | `a0fc735` |
| T12/T13 | Necessidade de manter a seleção visual e lógica consistentes ao retornar da tela de reserva. | A limpeza da seleção não reutilizava integralmente a função responsável por esse comportamento. | Reutilização da função de limpeza da seleção na navegação de retorno. | Leandro Willyan | Corrigido e validado | `ecff758` |
| T21 | Posicionamento inadequado do rodapé em páginas com pouco conteúdo. | Ausência de distribuição vertical da altura disponível. | Organização do layout utilizando Flexbox e expansão do conteúdo principal. | John Keyrrison | Corrigido e validado | `9e4f60d` |
| — | Divergências entre os preços e as cores registrados na documentação e na implementação. | Documentação desatualizada em relação ao código. | Revisão do DRI e do README conforme os valores e estados utilizados na aplicação. | Rayssa Emelly | Corrigido na documentação | `604bafe`, `9fb8b93`, `c954ff3` |

Os identificadores apresentados correspondem aos commits registrados no histórico do repositório GitHub.

### 3.1. Detalhamento da correção do RF06

Durante a execução do teste T08, em 13/12/2026, foi constatado que o painel de resumo apresentava os códigos dos assentos selecionados e o valor total da reserva, mas não exibia a quantidade de lugares selecionados.

A inspeção dos arquivos identificou que o JavaScript possuía uma referência ao identificador `qtd-assentos`, porém o elemento correspondente não estava presente no HTML.

Felipe Chen Fan realizou a integração do elemento ao painel de resumo, permitindo a atualização dinâmica da quantidade pelo JavaScript.

**Registro da correção:**

- **Responsável:** Felipe Chen Fan.
- **Arquivo alterado:** `index.html`.
- **Data registrada no commit:** 13/12/2026.
- **Commit:** [`804c1e6`](https://github.com/Rayssa-py/projeto-final-web1/commit/804c1e6).
- **Mensagem do commit:** Adiciona contador de assentos selecionados - RF06.
- **Data do reteste:** 14/12/2026.
- **Responsável pelo reteste:** Rayssa Emelly.
- **Resultado final:** Aprovado.

Em 14/12/2026, o teste T08 foi executado novamente, confirmando o funcionamento do contador de assentos durante a seleção, desmarcação e limpeza.

### 3.2. Observação sobre o console do navegador

Durante a verificação do console, foi identificada uma resposta HTTP 404 referente à tentativa de carregamento do arquivo `favicon.ico`.

O favicon corresponde ao ícone apresentado na aba do navegador.

A ausência desse recurso não representa um erro de execução JavaScript e não comprometeu as funcionalidades verificadas durante os testes.

Como o favicon não faz parte dos requisitos definidos para a aplicação, sua inclusão não foi considerada necessária para a conclusão do projeto.

### 3.3. Melhorias complementares realizadas

Além das correções identificadas, a equipe realizou melhorias na interface, na documentação e na lógica da aplicação.

| Melhoria | Responsável | Data do commit | Commit |
|---|---|---|---|
| Refinamento do formato visual dos assentos. | John Keyrrison | 13/12/2026 | `a5bca25` |
| Estilização das mensagens de sucesso e erro. | John Keyrrison | 13/12/2026 | `8ea5699` |
| Inclusão de atributos ARIA e avisos para leitores de tela. | Leandro Willyan | 13/12/2026 | `4c9bfd1` |
| Controle dos assentos ocupados separadamente por sessão. | Leandro Willyan | 13/12/2026 | `bcdf336` |
| Adequação dos cálculos aos preços de cada sala. | Leandro Willyan | 13/12/2026 | `a76cc13` |
| Atualização do planejamento JavaScript. | Leandro Willyan | 13/12/2026 | `1817094` |
| Atualização do wireframe conforme a interface implementada. | Rayssa Emelly | 13/12/2026 | `8668e38` |
| Revisão da documentação e dos requisitos. | Rayssa Emelly | 13/12/2026 | `9fb8b93` |
| Revisão do relatório de testes conforme a implementação. | Rayssa Emelly | 13/12/2026 | `9ab0601` |
| Finalização do README após a aprovação dos testes. | Rayssa Emelly | 14/12/2026 | `5e9e591` |
| Finalização do DRI após a validação dos requisitos. | Rayssa Emelly | 14/12/2026 | `dd8c479` |

Essas melhorias complementam os requisitos existentes e não representam novos requisitos obrigatórios.

O histórico completo das contribuições pode ser consultado no [histórico de commits do repositório](https://github.com/Rayssa-py/projeto-final-web1/commits/main/).

---

## 4. Reexecução dos testes e validação das correções

Após a implementação das correções, foram realizadas verificações para confirmar o funcionamento das funcionalidades relacionadas.

| Teste | Data | Resultado após correção | Commit da correção | Situação | Responsável |
|---|---|---|---|---|---|
| T08 | 14/12/2026 | O contador passou a apresentar corretamente a quantidade de assentos selecionados, sendo atualizado durante a seleção, desmarcação e limpeza. | `804c1e6` | Aprovado no reteste | Rayssa Emelly |
| T12 | 13/12/2026 | A limpeza da seleção funcionou corretamente, preservando os assentos ocupados e reiniciando o resumo. | `ecff758` | Aprovado | Rayssa Emelly |
| T13 | 13/12/2026 | O tipo de ingresso retornou para inteira e a seleção anterior foi eliminada ao acessar outra sessão. | `a0fc735`, `ecff758` | Aprovado | Rayssa Emelly |
| T21 | 14/12/2026 | O rodapé apresentou posicionamento adequado durante a navegação, sem sobreposição dos elementos da interface. | `9e4f60d` | Aprovado | Rayssa Emelly |

O T08 corresponde ao reteste de uma falha efetivamente observada durante a validação. Os testes T12, T13 e T21 confirmaram o funcionamento das melhorias implementadas anteriormente.

### 4.1. Histórico da validação preliminar

Durante a revisão inicial do projeto, foram realizadas análises dos arquivos com auxílio de inteligência artificial, contribuindo para a identificação de possíveis problemas de integração e para a elaboração dos procedimentos de teste.

Os resultados preliminares de versões anteriores não foram utilizados como aprovação definitiva dos requisitos.

A validação final foi baseada nos testes manuais realizados por Rayssa Emelly na aplicação publicada e na inspeção dos arquivos do projeto.

### 4.2. Resultado consolidado da validação

| Indicador | Resultado |
|---|---:|
| Total de casos de teste definidos | 22 |
| Testes aprovados na primeira execução de cada caso | 21 |
| Testes reprovados na primeira execução | 1 |
| Falhas funcionais identificadas durante os testes | 1 |
| Falhas funcionais corrigidas e validadas | 1 |
| Casos de teste aprovados ao final da validação | 22 |
| Casos de teste pendentes | 0 |
| Requisitos funcionais atendidos | 8 de 8 |
| Requisitos técnicos atendidos | 3 de 3 |
| Taxa de aprovação inicial | 95,45% |
| Taxa de aprovação final | 100% |

A taxa de aprovação final considera a correção e a reexecução do teste T08. O registro da reprovação inicial foi preservado para documentar o processo de identificação, correção e validação da falha.

### 4.3. Cobertura dos requisitos

| Requisito | Testes relacionados | Resultado final |
|---|---|---|
| RF01 — Identificação individual dos assentos | T02 | Aprovado |
| RF02 — Seleção e desmarcação de assentos | T03, T04 e T11 | Aprovado |
| RF03 — Bloqueio de assentos ocupados | T05 | Aprovado |
| RF04 — Cálculo automático do valor total | T06 e T14 | Aprovado |
| RF05 — Seleção do tipo de ingresso | T07, T13, T14 e T15 | Aprovado |
| RF06 — Atualização do painel de resumo | T08 | Aprovado após correção |
| RF07 — Confirmação de reserva e limpeza da seleção | T09, T10, T12 e T16 | Aprovado |
| RF08 — Navegação entre as telas | T01, T13, T16 e T17 | Aprovado |
| RT01 — HTML semântico | T18 | Aprovado |
| RT02 — Flexbox no mapa de assentos | T19 | Aprovado |
| RT03 — JavaScript puro | T20 | Aprovado |

Todos os requisitos funcionais e técnicos definidos no DRI foram contemplados pelos casos de teste.

---

## 5. Conclusão da equipe

### 5.1. Principais dificuldades identificadas

Uma das principais dificuldades técnicas identificadas durante o desenvolvimento foi a integração entre HTML, CSS e JavaScript, uma vez que os identificadores e as classes dos elementos precisam corresponder aos seletores utilizados no código.

Essa dificuldade foi observada na ausência do elemento responsável pela apresentação da quantidade de assentos selecionados no painel de resumo.

Também foi identificada a necessidade de manter os estados dos assentos, os valores dos ingressos e as informações do resumo consistentes durante a navegação entre as sessões.

A divisão de responsabilidades permitiu identificar os pontos de integração e encaminhar as correções aos integrantes responsáveis.

### 5.2. Problemas identificados e correções

Durante o desenvolvimento, foram identificadas divergências entre a documentação e a implementação, além de pontos relacionados à organização do rodapé e à manutenção dos estados da aplicação.

Foram realizadas revisões no DRI, no README, no wireframe, no HTML, no CSS e no JavaScript.

Entre as principais correções e melhorias estão:

- Integração do contador de assentos selecionados ao painel de resumo.
- Reinício do tipo de ingresso ao acessar uma sessão.
- Reutilização da função de limpeza da seleção.
- Organização vertical da interface e posicionamento do rodapé.
- Atualização da documentação conforme a implementação.

As funcionalidades relacionadas foram verificadas durante os testes, apresentando os resultados esperados após as correções.

Os commits correspondentes foram registrados neste relatório, permitindo acompanhar as alterações e identificar os responsáveis pelas contribuições.

### 5.3. Limitações da aplicação

O CineMaranguape funciona como uma simulação executada diretamente no navegador.

As reservas são mantidas temporariamente durante a execução da aplicação e não persistem após o recarregamento da página.

Não são utilizados sistemas de pagamento, autenticação, banco de dados ou armazenamento permanente, conforme o escopo definido para o trabalho.

Essas características representam limitações previstas no planejamento e não constituem falhas nos requisitos estabelecidos.

A ausência do favicon foi observada durante a inspeção do console, mas não interfere nas funcionalidades avaliadas.

### 5.4. Aprendizados

O desenvolvimento do projeto permitiu aplicar os conhecimentos estudados durante a disciplina de Desenvolvimento WEB I, incluindo:

- Estruturação de páginas com HTML semântico.
- Organização de elementos utilizando Flexbox.
- Manipulação do DOM com JavaScript.
- Utilização de funções, condicionais, eventos e estruturas de dados.
- Atualização dinâmica de informações.
- Integração entre diferentes arquivos e responsabilidades.
- Organização e versionamento de arquivos com Git e GitHub.
- Publicação de aplicações web utilizando GitHub Pages.
- Identificação, documentação e correção de falhas.
- Relação entre requisitos, planejamento, implementação e testes.

O processo de validação demonstrou a importância de testar as funcionalidades individualmente e verificar a integração entre os componentes da aplicação.

Também evidenciou a importância de registrar as alterações por meio de commits descritivos, facilitando o acompanhamento do desenvolvimento e a identificação das correções realizadas.

### 5.5. Considerações finais

A aplicação CineMaranguape atingiu os objetivos estabelecidos no Documento de Requisitos Iniciais (DRI).

Os oito requisitos funcionais e os três requisitos técnicos foram atendidos, incluindo a organização do mapa de assentos com Flexbox, a estruturação semântica do HTML e a implementação das funcionalidades utilizando JavaScript puro.

Durante a validação, foram definidos 22 casos de teste. Uma falha funcional foi identificada na apresentação da quantidade de assentos selecionados, sendo posteriormente corrigida e validada.

Ao final do processo, todos os 22 casos de teste foram aprovados, resultando em uma taxa de aprovação final de 100% nos cenários avaliados.

Não foram identificadas pendências funcionais relacionadas aos requisitos definidos no DRI após a conclusão dos testes.

O histórico de commits registra contribuições dos quatro integrantes da equipe, contemplando documentação, estruturação HTML, estilização CSS e implementação das funcionalidades JavaScript.

---

## 6. Publicação da aplicação

**Plataforma:** GitHub Pages

**Status da publicação:** Publicado e validado.

**Endereço oficial:**

https://rayssa-py.github.io/projeto-final-web1/

A publicação foi confirmada pelo GitHub e o funcionamento da aplicação publicada foi verificado durante a execução dos testes.

As imagens, os estilos e as funcionalidades necessárias para a realização das reservas simuladas foram carregados corretamente nos testes realizados.

O endereço da aplicação também está disponível no README do repositório.

---

**Responsável pela elaboração e validação do relatório:** Rayssa Emelly (`@Rayssa-py`)

**Instituição:** Instituto Federal do Ceará — Campus Maranguape

**Disciplina:** Desenvolvimento WEB I

**Professor:** Thomaz Maia

**Data de conclusão da validação:** 14/12/2026
