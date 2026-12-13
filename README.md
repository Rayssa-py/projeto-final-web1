<div align="center">

# 🎬 CineMaranguape — Sistema Web de Seleção e Reserva de Lugares

**Aplicação web interativa desenvolvida como Trabalho Final da disciplina de Desenvolvimento WEB I**  
*Instituto Federal do Ceará (IFCE) — Campus Maranguape | 2026*  
*Prof. Thomaz Maia*

<br>

![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow?style=for-the-badge)
![Instituição](https://img.shields.io/badge/IFCE-Campus%20Maranguape-green?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## 📋 Sobre o Projeto

O **CineMaranguape** é uma simulação de sistema de seleção e reserva de assentos para uma sala de cinema, executado diretamente no navegador. O projeto tem como foco aplicar boas práticas de estruturação semântica, estilização responsiva com Flexbox e manipulação dinâmica do DOM utilizando exclusivamente **HTML, CSS e JavaScript puros** (sem frameworks ou bibliotecas externas).

### ✨ Funcionalidades implementadas
- [x] **RF01:** Mapa de lugares identificados individualmente por fileira e número.
- [x] **RF02:** Seleção e desmarcação interativa de assentos disponíveis via clique.
- [x] **RF03:** Bloqueio de seleção para assentos previamente ocupados.
- [x] **RF04:** Cálculo automático do valor total da reserva em tempo real.
- [x] **RF05:** Seleção de tipo de ingresso (Inteira / Meia-entrada), com preço por sessão.
- [x] **RF06:** Painel de resumo listando os códigos dos assentos selecionados e quantidade.
- [x] **RF07:** Confirmação de reserva e limpeza de seleção.
- [x] **RF08:** Navegação fluida entre catálogo de filmes, seleção de salas e mapa de reserva.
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
  * Elaboração e manutenção da documentação técnica (README, DRI e Relatório de Testes).
  * Organização do cronograma, revisão dos commits e integração entre HTML, CSS e JS.
  * Execução dos casos de teste, registro de falhas e validação das correções.

* **Felipe Chen Fan (`@felipechen14-droid`) — Estruturação HTML**
  * Construção da estrutura base da página (`index.html`) utilizando tags semânticas (`RT01`).
  * Organização das seções de tela do cinema, mapa de assentos, legenda e painel de resumo.
  * Garantia de acessibilidade e identificação clara dos elementos para integração com CSS e JS.

* **John Keyrrison (`@JKeyrrison`) — Estilização e Layout CSS**
  * Desenvolvimento da identidade visual e estilos da aplicação (`style.css`).
  * Organização e alinhamento das fileiras e colunas do mapa de lugares utilizando **Flexbox** (`RT02`).
  * Diferenciação visual clara entre os estados dos assentos (disponível, selecionado e ocupado).

* **Leandro Willyan (`@le4ndror`) — Lógica e Interatividade JavaScript**
  * Implementação de toda a regra de negócio e eventos de clique (`scripts/script.js` / `RT03`).
  * Controle de alternância de estado dos assentos, bloqueio de lugares ocupados e cálculos dinâmicos.
  * Atualização em tempo real do resumo da compra e finalização da reserva.

---

## 📁 Estrutura do Repositório

```text
projeto-final-web1/
├── index.html                  # Estrutura semântica da aplicação
├── style.css                   # Estilização e mapa de assentos com Flexbox
├── scripts/
│   └── script.js               # Lógica de seleção, regras e cálculos em JS
├── img/                        # Imagens e ícones do projeto
├── docs/                       # Documentação exigida na disciplina
│   ├── DRI.md                  # Documento de Requisitos Iniciais
│   ├── wireframe.png           # Esboço visual original
│   ├── wireframe-revisado.png  # Esboço atualizado
│   ├── planejamentojs.md      # Planejamento lógico das funções JS
│   └── relatorio-testes.md     # Registro de validação e testes
└── README.md                   # Apresentação geral do projeto

```

## Execução e publicação

Abra `index.html` no navegador ou execute `python3 -m http.server 8000` na raiz e acesse `http://localhost:8000`.

Endereço previsto do GitHub Pages: https://rayssa-py.github.io/projeto-final-web1/ (publicação a confirmar pela equipe).

A reserva é uma simulação: os dados são mantidos apenas enquanto a página está aberta.

## Documentação

- [DRI](docs/DRI.md)
- [Wireframe original](docs/wireframe.png) e [revisado](docs/wireframe-revisado.png)
- [Planejamento JavaScript](docs/planejamentojs.md)
- [Relatório de testes](docs/relatorio-testes.md)

### Publicação no GitHub Pages

No repositório, acessar Settings → Pages → Deploy from a branch, selecionar `main` e `/ (root)` e salvar. Após a publicação, abrir o endereço informado pelo GitHub, executar os testes finais e confirmar o link acima.
