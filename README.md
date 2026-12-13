<div align="center">

# 🎬 CineMaranguape — Sistema Web de Seleção e Reserva de Lugares

**Aplicação web interativa desenvolvida como Trabalho Final da disciplina de Desenvolvimento WEB I**  
*Instituto Federal do Ceará (IFCE) — Campus Maranguape | 2026*  
*Prof. Thomaz Maia*

<br>

![Status](https://img.shields.io/badge/Status-Publicado-green?style=for-the-badge)
![Instituição](https://img.shields.io/badge/IFCE-Campus%20Maranguape-green?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

### 🌐 [Acessar o CineMaranguape](https://rayssa-py.github.io/projeto-final-web1/)

</div>

---

## 📋 Sobre o Projeto

O **CineMaranguape** é uma simulação de sistema de seleção e reserva de assentos para sessões de cinema, executado diretamente no navegador. O projeto tem como foco aplicar boas práticas de estruturação semântica, organização do layout e do mapa de assentos com Flexbox e manipulação dinâmica do DOM, utilizando exclusivamente **HTML, CSS e JavaScript puros** (sem frameworks ou bibliotecas externas).

### ✨ Funcionalidades do Projeto

- [x] **RF01:** Mapa de lugares identificados individualmente por fileira e número.
- [x] **RF02:** Seleção e desmarcação interativa de assentos disponíveis via clique.
- [x] **RF03:** Bloqueio de seleção para assentos previamente ocupados.
- [x] **RF04:** Cálculo automático do valor total da reserva em tempo real.
- [x] **RF05:** Seleção do tipo de ingresso (Inteira / Meia-entrada), com preço por sessão.
- [ ] **RF06:** Painel de resumo listando os códigos dos assentos selecionados e a quantidade total (pendente de integração do contador no HTML).
- [x] **RF07:** Confirmação de reserva e limpeza da seleção.
- [x] **RF08:** Navegação entre catálogo de filmes, seleção de salas e mapa de reserva.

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

* **Felipe Chen Fan (`@felipechen14-droid`) — Estruturação HTML**
  * Construção da estrutura base da página (`index.html`) utilizando tags semânticas (`RT01`).
  * Organização das seções do catálogo de filmes, seleção de salas, mapa de assentos, legenda e painel de resumo.
  * Identificação e organização dos elementos para integração com CSS e JavaScript.

* **John Keyrrison (`@JKeyrrison`) — Estilização e Layout CSS**
  * Desenvolvimento da identidade visual e dos estilos da aplicação (`style.css`).
  * Organização e alinhamento das fileiras e colunas do mapa de lugares utilizando **Flexbox** (`RT02`).
  * Diferenciação visual entre os estados dos assentos (disponível, selecionado e ocupado).

* **Leandro Willyan (`@le4ndror`) — Lógica e Interatividade JavaScript**
  * Elaboração e atualização do planejamento das funcionalidades JavaScript.
  * Implementação da lógica de funcionamento e dos eventos de clique (`scripts/script.js` / `RT03`).
  * Controle da alternância de estados dos assentos, bloqueio de lugares ocupados e cálculos dinâmicos.
  * Atualização do resumo da reserva, confirmação e limpeza da seleção.
  * Implementação da navegação entre as telas da aplicação.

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

---

## ▶️ Execução Local

Para executar a aplicação localmente, basta abrir o arquivo `index.html` no navegador.

Também é possível iniciar um servidor HTTP local com Python, executando o seguinte comando na raiz do projeto:

```bash
python3 -m http.server 8000
```

Em seguida, acesse:

http://localhost:8000

A reserva é uma simulação. Os dados são mantidos apenas enquanto a página está aberta, sem utilização de banco de dados, pagamentos ou armazenamento permanente.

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
