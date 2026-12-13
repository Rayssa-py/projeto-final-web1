# Relatório de Validação e Testes

**Aplicação:** CineMaranguape — Sistema Web de Seleção e Reserva de Lugares

**Data da última atualização:** 13/12/2026

**Responsável pela validação:** Rayssa Emelly (`@Rayssa-py`)

**Ambiente de validação:** Navegador web e aplicação publicada no GitHub Pages.

**Endereço da aplicação:** https://rayssa-py.github.io/projeto-final-web1/

## 1. Objetivo

Este relatório tem como objetivo registrar a validação dos requisitos funcionais e técnicos definidos no Documento de Requisitos Iniciais (DRI), verificando se o comportamento da aplicação corresponde ao planejamento realizado pela equipe.

Os testes abrangem a seleção e desmarcação de assentos, o bloqueio de lugares ocupados, os cálculos dos valores das reservas, a atualização do painel de resumo, a confirmação de reservas e a navegação entre as telas.

Também são consideradas situações inesperadas e limites de utilização, com o objetivo de verificar a consistência da aplicação.

---

## 2. Registro dos testes da equipe

### Classificação dos resultados

- **Aprovado:** o resultado obtido corresponde ao esperado.
- **Reprovado:** o resultado obtido apresenta divergências em relação ao esperado.
- **Não executado:** o teste ainda não foi realizado na versão atual da aplicação.

### Testes funcionais

| ID | RF | Data | Procedimento | Resultado esperado | Resultado obtido | Situação | Responsável |
|---|---|---|---|---|---|---|---|
| T01 | RF08 | — | Abrir a aplicação. | Exibir o catálogo inicial com os três filmes e suas respectivas imagens. | — | Não executado | — |
| T02 | RF01 | — | Selecionar um filme e acessar a primeira sessão. | Exibir 40 assentos identificados individualmente de A1 a E8, sem identificações duplicadas. | — | Não executado | — |
| T03 | RF02 | — | Clicar no assento disponível A1. | O assento passa para o estado selecionado e altera sua cor para laranja. | — | Não executado | — |
| T04 | RF02 | — | Clicar novamente no assento A1. | O assento retorna ao estado disponível, identificado pela cor verde. | — | Não executado | — |
| T05 | RF03 | — | Clicar em um assento previamente ocupado. | O assento permanece ocupado e não é incluído na seleção. | — | Não executado | — |
| T06 | RF04 | — | Selecionar A1 e A2 na Sala 01 com ingresso inteira. | Exibir o valor total de R$ 56,00. | — | Não executado | — |
| T07 | RF05 | — | Alterar o tipo de ingresso para meia-entrada, mantendo dois assentos selecionados na Sala 01. | Atualizar o valor total para R$ 28,00. | — | Não executado | — |
| T08 | RF06 | — | Selecionar dois assentos disponíveis. | Exibir os códigos dos dois assentos e a quantidade total igual a 2 no painel de resumo. | — | Não executado | — |
| T09 | RF07 | — | Confirmar a reserva dos assentos selecionados. | Alterar os assentos selecionados para ocupados, reiniciar o resumo e exibir uma mensagem de confirmação. | — | Não executado | — |
| T10 | RF07 | — | Tentar confirmar uma reserva sem selecionar assentos. | Impedir a confirmação e apresentar uma mensagem de aviso. | — | Não executado | — |
| T11 | RF02 | — | Clicar dez vezes consecutivas em um assento inicialmente disponível. | O assento retorna ao estado disponível, sem duplicações na seleção. | — | Não executado | — |
| T12 | RF07 | — | Selecionar assentos disponíveis e clicar em "Limpar Seleção". | Os assentos selecionados retornam ao estado disponível, os ocupados permanecem inalterados e o resumo é reiniciado. | — | Não executado | — |
| T13 | RF05/RF08 | — | Selecionar meia-entrada, retornar à seleção de salas e acessar outra sessão. | A nova sessão é exibida com o tipo de ingresso reiniciado para inteira e sem a seleção anterior. | — | Não executado | — |
| T14 | RF04/RF05 | — | Selecionar um assento na Sala 02 com ingresso inteira. | Exibir o valor total de R$ 36,00. | — | Não executado | — |
| T15 | RF05 | — | Alterar o ingresso da Sala 02 para meia-entrada. | Atualizar o valor total de um assento para R$ 18,00. | — | Não executado | — |
| T16 | RF07/RF08 | — | Confirmar uma reserva, acessar outra sessão e retornar à sessão anterior. | Os assentos reservados permanecem ocupados na sessão correspondente durante a execução da aplicação. | — | Não executado | — |
| T17 | RF08 | — | Retornar ao catálogo e selecionar outro filme. | Exibir as informações do novo filme e permitir a seleção de sua sessão. | — | Não executado | — |

### Testes técnicos e complementares

| ID | RF/RT | Data | Procedimento | Resultado esperado | Resultado obtido | Situação | Responsável |
|---|---|---|---|---|---|---|---|
| T18 | RT01 | — | Inspecionar a estrutura do arquivo HTML. | Identificar a utilização de tags semânticas na organização da página. | — | Não executado | — |
| T19 | RT02 | — | Inspecionar o CSS responsável pela organização do mapa de assentos. | Identificar a utilização de Flexbox na organização das fileiras e dos lugares. | — | Não executado | — |
| T20 | RT03 | — | Inspecionar o JavaScript e verificar o console do navegador durante a utilização da aplicação. | Identificar a utilização de JavaScript puro e ausência de erros de execução durante os testes. | — | Não executado | — |
| T21 | Layout | — | Navegar entre as telas do catálogo, seleção de salas e reserva. | O rodapé permanece após o conteúdo, sem sobreposição dos elementos da interface. | — | Não executado | — |
| T22 | Publicação | — | Acessar a aplicação pelo GitHub Pages e realizar uma reserva simulada. | Carregar corretamente as imagens, os estilos e as funcionalidades JavaScript. | — | Não executado | — |

### Situações inesperadas e limites

Os testes T10 e T11 foram definidos para verificar situações de utilização que podem comprometer a consistência da aplicação:

- T10: tentativa de confirmar uma reserva sem selecionar assentos.
- T11: realização de cliques consecutivos no mesmo assento.

Esses testes verificam se a aplicação impede operações inválidas e mantém corretamente os estados dos lugares.

---

## 3. Problemas identificados e correções

Durante a revisão dos arquivos e da documentação, foram identificados pontos de integração e melhorias necessárias.

As observações abaixo foram obtidas por inspeção dos arquivos do projeto. Elas não substituem os resultados dos testes executados no navegador.

| Teste relacionado | Problema identificado | Causa | Correção ou encaminhamento | Situação da correção | Commit |
|---|---|---|---|---|---|
| T08 | Ausência da quantidade de assentos no painel de resumo. | O elemento `qtd-assentos`, utilizado pelo JavaScript, ainda não estava presente no HTML analisado. | Integrar o elemento correspondente ao painel de resumo. | Pendente | — |
| T13 | Possibilidade de manter o tipo de ingresso selecionado anteriormente ao acessar outra sessão. | O tipo de ingresso não era reiniciado na preparação do mapa. | Reinício do tipo de ingresso para inteira ao acessar uma sessão. | Implementada, aguardando teste | A registrar |
| T12/T13 | Necessidade de manter a seleção visual e lógica consistentes ao retornar da tela de reserva. | A limpeza da seleção não reutilizava integralmente a função responsável por esse comportamento. | Reutilização da função de limpeza da seleção na navegação de retorno. | Implementada, aguardando teste | A registrar |
| T21 | Posicionamento inadequado do rodapé em páginas com pouco conteúdo. | Ausência de distribuição vertical da altura disponível. | Organização do layout utilizando Flexbox e expansão do conteúdo principal. | Implementada, aguardando teste | A registrar |
| — | Divergências entre os preços e as cores registrados na documentação e na implementação. | Documentação desatualizada em relação ao código. | Revisão do DRI e do README conforme os valores e estados utilizados na aplicação. | Corrigida na documentação | A registrar |

Os identificadores dos commits deverão ser preenchidos conforme o histórico real do repositório.

### Melhorias complementares realizadas

Além das correções identificadas, a equipe realizou melhorias na interface e na lógica da aplicação:

- Refinamento da representação visual dos assentos e da legenda.
- Ajustes na apresentação das telas e das mensagens.
- Inclusão de atributos de acessibilidade nos assentos.
- Atualização do planejamento JavaScript.
- Revisão do wireframe e dos documentos do projeto.

Essas melhorias complementam os requisitos existentes e não representam novos requisitos obrigatórios.

---

## 4. Reexecução dos testes

Após a implementação das correções, os testes correspondentes deverão ser executados novamente para verificar se os problemas foram resolvidos e se as alterações não prejudicaram outras funcionalidades.

| Teste | Data | Resultado após correção | Situação |
|---|---|---|---|
| T08 | — | Aguardando integração do contador de assentos no HTML e execução do teste. | Não executado |
| T12 | — | Aguardando validação da limpeza da seleção. | Não executado |
| T13 | — | Aguardando validação do reinício do tipo de ingresso e da limpeza da seleção ao trocar de sessão. | Não executado |
| T21 | — | Aguardando validação do posicionamento do rodapé. | Não executado |

### Histórico da validação preliminar

Em 13/12/2026, foram realizadas verificações automatizadas com auxílio de inteligência artificial em uma versão revisada do projeto.

Essas verificações auxiliaram na identificação de possíveis problemas de integração e na elaboração dos procedimentos de teste.

Como a versão utilizada nessas verificações não corresponde integralmente à versão atual do repositório, seus resultados não foram considerados como aprovação definitiva dos requisitos pela equipe.

A validação final deverá considerar os resultados efetivamente observados na aplicação entregue.

---

## 5. Conclusão da equipe

### 5.1. Principais dificuldades identificadas

A integração entre HTML, CSS e JavaScript exige que os identificadores e as classes dos elementos correspondam aos seletores utilizados no código.

Também foi identificada a necessidade de manter os estados dos assentos, os valores dos ingressos e as informações do painel de resumo consistentes durante a navegação entre as sessões.

### 5.2. Problemas identificados e correções

Durante o desenvolvimento, foram identificadas divergências entre a documentação e a implementação, além de pontos relacionados à organização do rodapé e à manutenção dos estados da aplicação.

Foram realizadas revisões no DRI, no README, no wireframe, no CSS e no JavaScript.

Entre as melhorias implementadas estão o reinício do tipo de ingresso ao acessar uma sessão, a reutilização da função de limpeza da seleção e a organização vertical da interface.

A validação dessas alterações deverá ser concluída por meio dos testes registrados neste relatório.

### 5.3. Limitações da aplicação

O CineMaranguape funciona como uma simulação executada diretamente no navegador.

As reservas são mantidas temporariamente durante a execução da aplicação e não persistem após o recarregamento da página.

Não são utilizados sistemas de pagamento, autenticação, banco de dados ou armazenamento permanente, conforme o escopo definido para o trabalho.

Na versão analisada, a exibição da quantidade de assentos selecionados ainda depende da integração do elemento correspondente no HTML.

### 5.4. Aprendizados

O desenvolvimento do projeto envolve a aplicação dos conhecimentos estudados durante a disciplina, incluindo:

- Estruturação de páginas com HTML semântico.
- Organização de elementos utilizando Flexbox.
- Manipulação do DOM com JavaScript.
- Utilização de funções, condicionais, eventos e estruturas de dados.
- Atualização dinâmica de informações.
- Integração entre diferentes arquivos e responsabilidades.
- Organização e versionamento de arquivos com Git e GitHub.
- Relação entre requisitos, planejamento, implementação e testes.

A conclusão definitiva deverá ser complementada com os resultados dos testes e os aprendizados efetivamente observados pela equipe.

---

## 6. Publicação da aplicação

**Plataforma:** GitHub Pages

**Status da publicação:** Publicado.

**Endereço oficial:**

https://rayssa-py.github.io/projeto-final-web1/

A publicação foi confirmada pelo GitHub. A validação do funcionamento completo da aplicação publicada será registrada no teste T22.

O endereço da aplicação também está disponível no README do repositório.
