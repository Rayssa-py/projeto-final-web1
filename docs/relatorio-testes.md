# Relatório de validação e testes

**Aplicação:** CineMaranguape
**Data:** 13/12/2026 — revisão proposta

Testes automatizados executados pelo assistente em Chromium local, usando HTML, CSS, JS e imagens da versão revisada do ZIP incorporados em uma página de teste (navegação local bloqueada pelo ambiente). Não representam testes realizados pelos integrantes. A equipe deve repetir os testes, registrar seus próprios resultados e confirmar a publicação.

## 1. Registro dos testes

| ID | RF/RT | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
|---|---|---|---|---|---|---|---|
| T01 | RF08 | 13/12/2026 | Abrir página | Somente catálogo visível e três imagens carregadas | Somente catálogo visível e três imagens carregadas | Aprovado | Assistente (automação local) |
| T02 | RF01 | 13/12/2026 | Abrir primeira sessão | 40 códigos únicos, cinco ocupados | 40 códigos únicos, cinco ocupados | Aprovado | Assistente (automação local) |
| T03 | RF02 | 13/12/2026 | Selecionar A1 | A1 selecionado | A1 selecionado | Aprovado | Assistente (automação local) |
| T04 | RF02 | 13/12/2026 | Desmarcar A1 | A1 livre | A1 livre | Aprovado | Assistente (automação local) |
| T05 | RF03 | 13/12/2026 | Clicar A8 ocupado | A8 ocupado, quantidade zero e aviso | A8 ocupado, quantidade zero e aviso | Aprovado | Assistente (automação local) |
| T06 | RF04/RF06 | 13/12/2026 | Selecionar A1 e A2 | Lista A1, A2; quantidade 2; total 56,00 | Lista A1, A2; quantidade 2; total 56,00 | Aprovado | Assistente (automação local) |
| T07 | RF05 | 13/12/2026 | Trocar para meia | Total 28,00 | Total 28,00 | Aprovado | Assistente (automação local) |
| T08 | RF07 | 13/12/2026 | Confirmar reserva | A1 e A2 ocupados, total zero e mensagem de sucesso | A1 e A2 ocupados, total zero e mensagem de sucesso | Aprovado | Assistente (automação local) |
| T09 | RF07 | 13/12/2026 | Confirmar novamente sem seleção (limite) | Aviso e assentos continuam ocupados | Aviso e assentos continuam ocupados | Aprovado | Assistente (automação local) |
| T10 | RF02 | 13/12/2026 | Clicar dez vezes em B1 (limite) | B1 livre e quantidade zero | B1 livre e quantidade zero | Aprovado | Assistente (automação local) |
| T11 | RF07 | 13/12/2026 | Limpar seleção | B1 livre, A1 ocupado, resumo zerado | B1 livre, A1 ocupado, resumo zerado | Aprovado | Assistente (automação local) |
| T12 | RF08 | 13/12/2026 | Trocar de sala | A1 e B1 livres, sessão 21:15 e ingresso inteira | A1 e B1 livres, sessão 21:15 e ingresso inteira | Aprovado | Assistente (automação local) |
| T13 | RF04 | 13/12/2026 | Selecionar na sala 02 | Total 36,00 | Total 36,00 | Aprovado | Assistente (automação local) |
| T14 | RF08 | 13/12/2026 | Retornar à primeira sala | A1 ocupado e B1 livre | A1 ocupado e B1 livre | Aprovado | Assistente (automação local) |
| T15 | RF08 | 13/12/2026 | Escolher outro filme | A1 livre e filme Operação Natal | A1 livre e filme Operação Natal | Aprovado | Assistente (automação local) |
| T16 | RT02 | 13/12/2026 | Abrir reserva com largura 320 | Sem rolagem horizontal da página e assentos visíveis | Sem rolagem horizontal da página e assentos visíveis | Aprovado | Assistente (automação local) |
| T17 | RT02 | 13/12/2026 | Abrir reserva com largura 375 | Sem rolagem horizontal da página e assentos visíveis | Sem rolagem horizontal da página e assentos visíveis | Aprovado | Assistente (automação local) |
| T18 | RT02 | 13/12/2026 | Abrir reserva com largura 768 | Sem rolagem horizontal da página e assentos visíveis | Sem rolagem horizontal da página e assentos visíveis | Aprovado | Assistente (automação local) |
| T19 | RT02 | 13/12/2026 | Abrir reserva com largura 1280 | Sem rolagem horizontal da página e assentos visíveis | Sem rolagem horizontal da página e assentos visíveis | Aprovado | Assistente (automação local) |
| T20 | RT03 | 13/12/2026 | Verificar erros JavaScript durante os testes | Nenhum erro de execução | Nenhum erro de execução | Aprovado | Assistente (automação local) |

## 2. Problemas e correções

Os problemas abaixo foram identificados por inspeção dos arquivos originais. Não são resultados inventados de testes reprovados.

| Teste | Problema | Causa | Correção | Commit |
|---|---|---|---|---|
| T06 | Quantidade ausente no resumo | Elemento `qtd-assentos` inexistente | Incluído no HTML | Pendente de registro |
| T16–T19 | Risco de layout apertado em telas pequenas | Estilos sem ajustes específicos suficientes | Ajustes responsivos no CSS | Pendente de registro |
| T21 | Rodapé acima da parte inferior da janela quando há pouco conteúdo | Layout sem distribuição vertical da altura disponível | Flexbox no body e expansão do conteúdo principal | Pendente de registro |
| — | Divergências entre DRI e aplicação | Preços e cores desatualizados | Documentação alinhada ao código | Pendente de registro |

## 3. Reexecução dos testes

| Teste | Data | Resultado após correção | Situação |
|---|---|---|---|
| T06 | 13/12/2026 | Contador, lista e total corretos na revisão automatizada anterior | Aprovado na revisão anterior |
| T16–T19 | 13/12/2026 | Sem rolagem horizontal da página na revisão automatizada anterior | Aprovado na revisão anterior |
| T21 | — | Verificar rodapé na parte inferior em páginas curtas e ausência de sobreposição em páginas longas | Não executado |

Os resultados automatizados acima correspondem à revisão anterior ao último ajuste do rodapé. A versão final precisa ser validada novamente.

## 4. Validação final pela equipe

Executar os procedimentos da seção 1 na versão final, preferencialmente no GitHub Pages. Registrar o resultado observado, a data e o nome de quem efetivamente executou cada teste. Não marcar como aprovado antes da execução.

| ID | RF/RT | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
|---|---|---|---|---|---|---|---|
| T01 | RF08 | — | Abrir página | Somente catálogo visível e três imagens carregadas | — | Não executado pela equipe | — |
| T02 | RF01 | — | Abrir primeira sessão | 40 códigos únicos, cinco ocupados | — | Não executado pela equipe | — |
| T03 | RF02 | — | Selecionar A1 | A1 selecionado | — | Não executado pela equipe | — |
| T04 | RF02 | — | Desmarcar A1 | A1 livre | — | Não executado pela equipe | — |
| T05 | RF03 | — | Clicar A8 ocupado | A8 ocupado, quantidade zero e aviso | — | Não executado pela equipe | — |
| T06 | RF04/RF06 | — | Selecionar A1 e A2 | Lista A1, A2; quantidade 2; total 56,00 | — | Não executado pela equipe | — |
| T07 | RF05 | — | Trocar para meia | Total 28,00 | — | Não executado pela equipe | — |
| T08 | RF07 | — | Confirmar reserva | A1 e A2 ocupados, total zero e mensagem de sucesso | — | Não executado pela equipe | — |
| T09 | RF07 | — | Confirmar novamente sem seleção (limite) | Aviso e assentos continuam ocupados | — | Não executado pela equipe | — |
| T10 | RF02 | — | Clicar dez vezes em B1 (limite) | B1 livre e quantidade zero | — | Não executado pela equipe | — |
| T11 | RF07 | — | Limpar seleção | B1 livre, A1 ocupado, resumo zerado | — | Não executado pela equipe | — |
| T12 | RF08 | — | Trocar de sala | A1 e B1 livres, sessão 21:15 e ingresso inteira | — | Não executado pela equipe | — |
| T13 | RF04 | — | Selecionar na sala 02 | Total 36,00 | — | Não executado pela equipe | — |
| T14 | RF08 | — | Retornar à primeira sala | A1 ocupado e B1 livre | — | Não executado pela equipe | — |
| T15 | RF08 | — | Escolher outro filme | A1 livre e filme Operação Natal | — | Não executado pela equipe | — |
| T16 | RT02 | — | Abrir reserva com largura 320 | Sem rolagem horizontal da página e assentos visíveis | — | Não executado pela equipe | — |
| T17 | RT02 | — | Abrir reserva com largura 375 | Sem rolagem horizontal da página e assentos visíveis | — | Não executado pela equipe | — |
| T18 | RT02 | — | Abrir reserva com largura 768 | Sem rolagem horizontal da página e assentos visíveis | — | Não executado pela equipe | — |
| T19 | RT02 | — | Abrir reserva com largura 1280 | Sem rolagem horizontal da página e assentos visíveis | — | Não executado pela equipe | — |
| T20 | RT03 | — | Verificar erros JavaScript durante os testes | Nenhum erro de execução | — | Não executado pela equipe | — |
| T21 | Layout | — | Abrir catálogo e reserva em diferentes alturas de janela | Rodapé no fim da janela ou após o conteúdo, sem sobreposição | — | Não executado | — |
| T22 | Publicação | — | Abrir endereço público e realizar uma reserva | Imagens, CSS e JS carregam e reserva funciona | — | Não executado | — |

## 5. Conclusão

### Dificuldades técnicas identificadas
A integração entre HTML, CSS e JavaScript exige que os identificadores dos elementos correspondam aos seletores utilizados no código. Também é necessário manter os estados dos assentos e os valores do resumo consistentes durante a navegação entre sessões.

### Problemas identificados e corrigidos
A revisão corrigiu a ausência do contador de assentos, divergências de preços e cores na documentação, ajustes de responsividade e o posicionamento do rodapé. Os resultados da revisão automatizada anterior estão registrados neste relatório; a validação final permanece pendente.

### Limitações
A aplicação é uma simulação no navegador. As reservas não persistem após recarregar a página e não há pagamento, autenticação ou banco de dados, conforme o escopo do trabalho. A publicação e o último ajuste visual ainda precisam ser testados.

### Aprendizados
O projeto demonstra a integração de HTML semântico, Flexbox, eventos JavaScript, manipulação do DOM, condicionais e atualização dinâmica de informações. Também demonstra a importância de relacionar requisitos, implementação e testes. A equipe deve complementar esta conclusão com os aprendizados e dificuldades que efetivamente vivenciou.

## 6. Publicação

Endereço previsto: https://rayssa-py.github.io/projeto-final-web1/ . Status: a confirmar pela equipe. Após publicar, executar T22 e atualizar o README.
