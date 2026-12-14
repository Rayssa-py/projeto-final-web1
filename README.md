<div align="center">

# 🎬 CineMaranguape — Sistema Web de Seleção e Reserva de Lugares

**Aplicação web interativa desenvolvida como Trabalho Final da disciplina de Desenvolvimento WEB I**  
*Instituto Federal do Ceará (IFCE) — Campus Maranguape | 2026*  
*Prof. Thomaz Maia*

<br>

![Status](https://img.shields.io/badge/Status-Concluído-green?style=for-the-badge)
![Testes](https://img.shields.io/badge/Testes-22%2F22%20Aprovados-green?style=for-the-badge)
![Instituição](https://img.shields.io/badge/IFCE-Campus%20Maranguape-green?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

### 🌐 [Acessar o CineMaranguape](https://rayssa-py.github.io/projeto-final-web1/)

</div>

---

## 📋 Sobre o Projeto

O **CineMaranguape** é uma simulação de sistema de seleção e reserva de assentos para sessões de cinema, executado diretamente no navegador. O projeto tem como foco aplicar boas práticas de estruturação semântica, organização do layout e do mapa de assentos com Flexbox e manipulação dinâmica do DOM, utilizando exclusivamente **HTML, CSS e JavaScript puros** (sem frameworks ou bibliotecas externas).

A aplicação permite consultar os filmes em cartaz, escolher uma sala e horário, selecionar assentos disponíveis, definir o tipo de ingresso, acompanhar o resumo e o valor total e confirmar uma reserva simulada.

### ✨ Funcionalidades do Projeto

- [x] **RF01:** Mapa de lugares identificados individualmente por fileira e número.
- [x] **RF02:** Seleção e desmarcação interativa de assentos disponíveis via clique.
- [x] **RF03:** Bloqueio de seleção para assentos previamente ocupados.
- [x] **RF04:** Cálculo automático do valor total da reserva em tempo real.
- [x] **RF05:** Seleção do tipo de ingresso (Inteira / Meia-entrada), com preço por sessão.
- [x] **RF06:** Painel de resumo atualizado dinamicamente com os códigos dos assentos selecionados e a quantidade total.
- [x] **RF07:** Confirmação de reserva e limpeza da seleção.
- [x] **RF08:** Navegação entre catálogo de filmes, seleção de salas e mapa de reserva.

### 💻 Requisitos Técnicos

- [x] **RT01:** Utilização de tags semânticas na estruturação do HTML.
- [x] **RT02:** Utilização de Flexbox na organização do mapa de assentos.
- [x] **RT03:** Implementação da lógica e da interatividade utilizando JavaScript puro.

Todos os requisitos funcionais e técnicos definidos no DRI foram implementados e validados.

---

## 👥 Equipe e Responsabilidades

<table>
  <tr>
    <td align="center" width="25%">
      <a href="https://github.com/Rayssa-py">
        <img src="https://github.com/Rayssa-py.png" width="100px;" alt="Foto de Rayssa Emelly"/><br>
        <sub><b>Rayssa Emelly</b></sub><br>
        <sub><code>@Rayssa-py</code></sub>
      </a>
    </td>
    <td align="center" width="25%">
      <a href="https://github.com/felipechen14-droid">
        <img src="https://github.com/felipechen14-droid.png" width="100px;" alt="Foto de Felipe Chen Fan"/><br>
        <sub><b>Felipe Chen Fan</b></sub><br>
        <sub><code>@felipechen14-droid</code></sub>
      </a>
    </td>
    <td align="center" width="25%">
      <a href="https://github.com/JKeyrrison">
        <img src="https://github.com/JKeyrrison.png" width="100px;" alt="Foto de John Keyrrison"/><br>
        <sub><b>John Keyrrison</b></sub><br>
        <sub><code>@JKeyrrison</code></sub>
      </a>
    </td>
    <td align="center" width="25%">
      <a href="https://github.com/le4ndror">
        <img src="https://github.com/le4ndror.png" width="100px;" alt="Foto de Leandro Willyan"/><br>
        <sub><b>Leandro Willyan</b></sub><br>
        <sub><code>@le4ndror</code></sub>
      </a>
    </td>
  </tr>
</table>

### 🛠️ Divisão de Tarefas

* **Rayssa Emelly (`@Rayssa-py`) — Planejamento, Integração, Validação e Testes**
  * Elaboração e manutenção da documentação do projeto (README, DRI e Relatório de Testes).
  * Elaboração e revisão do wireframe da aplicação.
  * Organização do cronograma, acompanhamento dos commits e integração entre HTML, CSS e JavaScript.
  * Execução dos casos de teste, registro de falhas e validação das correções.
  * Publicação da aplicação no GitHub Pages.
  * Validação final dos requisitos funcionais e técnicos.

* **Felipe Chen Fan (`@felipechen14-droid`) — Estruturação HTML**
  * Construção da estrutura base da página (`index.html`) utilizando tags semânticas (`RT01`).
  * Organização das seções do catálogo de filmes, seleção de salas, mapa de assentos, legenda e painel de resumo.
  * Identificação e organização dos elementos para integração com CSS e JavaScript.
  * Correção e integração do contador de assentos selecionados no painel de resumo (`RF06`).

* **John Keyrrison (`@JKeyrrison`) — Estilização e Layout CSS**
  * Desenvolvimento da identidade visual e dos estilos da aplicação (`style.css`).
  * Organização e alinhamento das fileiras e colunas do mapa de lugares utilizando **Flexbox** (`RT02`).
  * Diferenciação visual entre os estados dos assentos (disponível, selecionado e ocupado).
  * Refinamento da representação visual dos assentos e da legenda.
  * Estilização das telas, dos controles e das mensagens da aplicação.
  * Ajuste do posicionamento do rodapé utilizando Flexbox.

* **Leandro Willyan (`@le4ndror`) — Lógica e Interatividade JavaScript**
  * Elaboração e atualização do planejamento das funcionalidades JavaScript.
  * Implementação da lógica de funcionamento e dos eventos de clique (`scripts/script.js` / `RT03`).
  * Controle da alternância de estados dos assentos, bloqueio de lugares ocupados e cálculos dinâmicos.
  * Atualização do resumo da reserva, confirmação e limpeza da seleção.
  * Implementação da navegação entre as telas da aplicação.
  * Controle dos assentos ocupados separadamente por sessão.
  * Implementação de melhorias de acessibilidade nos assentos.
  * Reinício do tipo de ingresso e limpeza da seleção durante a navegação entre sessões.

---

## 📁 Estrutura do Repositório

```text
projeto-final-web1/
├── index.html                  # Estrutura semântica da aplicação
├── style.css                   # Estilização e mapa de assentos com Flexbox
├── scripts/
│   └── script.js               # Lógica de seleção, regras e cálculos em JS
├── img/                        # Imagens do projeto
├── docs/                       # Documentação exigida na disciplina
│   ├── DRI.md                  # Documento de Requisitos Iniciais
│   ├── wireframe.png           # Esboço visual original
│   ├── wireframe-revisado.png   # Esboço atualizado
│   ├── planejamentojs.md       # Planejamento das funcionalidades JS
│   └── relatorio-testes.md      # Registro de validação e testes
└── README.md                   # Apresentação geral do projeto
```

---

## 🌐 Publicação no GitHub Pages

A aplicação está publicada no GitHub Pages e pode ser acessada diretamente pelo navegador, sem necessidade de instalação.

**Endereço da aplicação:**

https://rayssa-py.github.io/projeto-final-web1/

O funcionamento da aplicação publicada foi validado durante a execução dos testes.

---

## ▶️ Execução Local

Para executar a aplicação localmente, basta abrir o arquivo `index.html` no navegador.

Também é possível iniciar um servidor HTTP local com Python, executando o seguinte comando na raiz do projeto:

```bash
python3 -m http.server 8000
```

Em seguida, acesse:

http://localhost:8000

A reserva é uma simulação. Os dados são mantidos temporariamente durante a execução da aplicação e não persistem após o recarregamento da página, sem utilização de banco de dados, pagamentos ou armazenamento permanente.

---

## 🧪 Validação e Testes

A validação da aplicação foi realizada nos dias 13 e 14 de dezembro de 2026, por meio de testes no navegador e inspeção dos arquivos HTML, CSS e JavaScript.

Foram verificados todos os requisitos funcionais e técnicos definidos no DRI, incluindo situações inesperadas, como a tentativa de confirmar uma reserva sem assentos selecionados e a realização de cliques consecutivos no mesmo assento.

Durante a validação, foi identificada a ausência do contador de assentos selecionados no painel de resumo (`RF06`).

A correção foi realizada por Felipe Chen Fan no arquivo `index.html`, registrada em 13/12/2026 no commit [`804c1e6`](https://github.com/Rayssa-py/projeto-final-web1/commit/804c1e6), com a mensagem "Adiciona contador de assentos selecionados - RF06".

Em 14/12/2026, Rayssa Emelly realizou a reexecução do teste T08, confirmando a atualização dinâmica da quantidade de assentos durante a seleção, desmarcação e limpeza. O teste foi aprovado após a correção.

### Resultados finais

| Indicador | Resultado |
| :--- | :---: |
| Total de casos de teste | 22 |
| Testes aprovados na primeira execução | 21 |
| Casos de teste com falha identificada | 1 |
| Falhas corrigidas e validadas | 1 |
| Testes aprovados ao final da validação | 22 |
| Pendências funcionais identificadas | 0 |
| Requisitos funcionais atendidos | 8 de 8 |
| Requisitos técnicos atendidos | 3 de 3 |
| Taxa de aprovação final | **100%** |

Não foram identificados erros de execução JavaScript durante os testes realizados. Foi observada uma resposta HTTP 404 referente ao arquivo `favicon.ico`, que não comprometeu as funcionalidades avaliadas e não faz parte dos requisitos obrigatórios da aplicação.

Os procedimentos, resultados, problemas identificados, correções, commits e retestes estão registrados no [Relatório de Validação e Testes](docs/relatorio-testes.md).

---

## 📚 Documentação

Os documentos abaixo registram o planejamento, o desenvolvimento, a evolução e a validação da aplicação.

- [Documento de Requisitos Iniciais (DRI)](docs/DRI.md)
- [Wireframe original](docs/wireframe.png)
- [Wireframe revisado](docs/wireframe-revisado.png)
- [Planejamento JavaScript](docs/planejamentojs.md)
- [Relatório de Validação e Testes](docs/relatorio-testes.md)

---

<div align="center">

**CineMaranguape — Desenvolvimento WEB I**

Instituto Federal do Ceará — Campus Maranguape | 2026

</div>
