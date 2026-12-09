# 📕 Projeto Pokédex

Pokédex web estática feita com **HTML, CSS e JavaScript puro** (sem frameworks nem build). Cada geração tem sua própria página, e cada Pokémon aparece em um cartão com número, nome, sprite animado, tipos e descrição. O projeto tem tema claro/escuro, menu de gerações e botões para alternar entre as formas **Shiny, Mega, Alola, Galar, Hisui e Gigamax**.

---

## ✨ Funcionalidades

- **9 páginas, uma por geração** (Kanto até Paldea), com navegação por um menu na pokébola do cabeçalho.
- **Cartões de Pokémon** com número, nome, imagem (GIF animado ou PNG), tipos coloridos e descrição com rolagem.
- **Troca de forma da imagem** por botões no cartão: Shiny, Mega, Alola, Galar, Hisui e Gigamax. Só aparecem os botões das formas que o Pokémon tem.
- **Modo claro/escuro**, com troca do ícone sol ↔ lua.
- **Fundo animado de pokébolas**, em loop contínuo e sem "pulo".
- **Menu hambúrguer acessível**, com `aria-expanded`, `aria-controls`, fechamento por clique fora ou tecla `Esc`.
- **Respeito a `prefers-reduced-motion`**: quem desativa animações no sistema não vê o fundo nem o menu animados.

---

## 📁 Estrutura do projeto

```
projeto-pokedex/
├── index.html                 # 1ª geração – Kanto (página principal)
├── geracao-2.html             # 2ª geração – Johto
├── geracao-3.html             # 3ª geração – Hoenn
├── geracao-4.html             # 4ª geração – Sinnoh
├── geracao-5.html             # 5ª geração – Unova
├── geracao-6.html             # 6ª geração – Kalos
├── geracao-7.html             # 7ª geração – Alola
├── geracao-8.html             # 8ª geração – Galar
├── geracao-9.html             # 9ª geração – Paldea
├── pokedex_kanto_completa.md  # Textos de apoio: #001–#151 (151 entradas)
└── src/
    ├── css/
    │   ├── reset.css          # Reset básico (margens, box-sizing, listas)
    │   ├── global.css         # Cores dos tipos, scrollbar, fundo animado, menu
    │   ├── style.css          # Layout do cabeçalho, cartões e botões
    │   └── responsive.css     # Reservado para media queries (hoje vazio)
    ├── js/
    │   └── index.js           # Tema, troca de formas e menu de gerações
    └── image/
        ├── pokeball.png       # Logo / botão do menu
        ├── pokebolas.jpg      # Padrão do fundo animado
        ├── sun.png            # Ícone do tema claro
        └── moon.png           # Ícone do tema escuro
```

> As imagens dos Pokémon **não ficam no repositório**: são carregadas por URL do [Pokémon Database](https://pokemondb.net) (e, em alguns Megas, da wiki do PokéXGames).

---

## 🧩 Anatomia de uma página

Todas as páginas seguem o mesmo esqueleto:

1. **`<header>`**: menu da pokébola, título da geração e botão de tema.
2. **`<main>`**: uma lista `ul.listagem-pokemon` com um `li.cartao-pokemon` por Pokémon.
3. **`<script>`**: o mesmo `src/js/index.js` em todas as páginas.

### Estrutura de um cartão

```html
<li class="cartao-pokemon"
    data-shiny="URL da imagem shiny"
    data-mega="URL da imagem mega"
    data-gmax="URL da imagem gigamax">

    <div class="informacoes">
        <span>#003</span>
        <span>Venusaur</span>
    </div>

    <a href="https://pokemondb.net/pokedex/venusaur" target="_blank">
        <img src="URL da imagem normal" alt="Venusaur" class="gif">
    </a>

    <div class="botoes-imagem">
        <button type="button" class="botao-alterar-imagem" data-forma="shiny">✨ Shiny</button>
        <button type="button" class="botao-alterar-imagem" data-forma="mega">Mega</button>
        <button type="button" class="botao-alterar-imagem" data-forma="gmax">Gigamax</button>
    </div>

    <ul class="type">
        <li class="tipo-grass">grass</li>
        <li class="tipo-poison">poison</li>
    </ul>

    <p class="descricao">Texto da Pokédex...</p>
</li>
```

**Como as formas funcionam:** o atributo `data-forma` do botão deve ter o mesmo nome do atributo `data-*` do `<li>`. O botão `data-forma="mega"` busca a URL em `data-mega`, e assim por diante.

---

## ⚙️ JavaScript (`src/js/index.js`)

O arquivo tem três blocos independentes.

### 1. Alternar tema claro/escuro
- Escuta o clique em `#botao-alterar-tema`.
- Faz `toggle` da classe `dark-mode` no `<body>`.
- Troca o `src` do ícone entre `sun.png` e `moon.png`.

### 2. Trocar a forma do Pokémon
- Usa **delegação de eventos**: um único listener no `document` trata todos os botões `.botao-alterar-imagem`, inclusive os de cartões futuros.
- Fluxo ao clicar em um botão:
  1. Guarda a imagem original em `imagem.dataset.original` (na primeira vez).
  2. Restaura a imagem original e limpa a marcação `.ativo` de todos os botões do cartão.
  3. Se o botão clicado já estava ativo, para aqui. Com isso o segundo clique **volta ao normal**.
  4. Caso contrário, marca o botão como `.ativo` e troca o `src` pela URL do `data-*` correspondente.
- Para `gmax` (Dynamax comum, sem sprite próprio), a imagem não muda e só recebe a classe `dynamax`.

### 3. Menu de gerações
- `abrirMenu()` / `fecharMenu()` controlam o atributo `hidden` do `<nav>` e o `aria-expanded` do botão.
- O menu fecha ao **clicar fora** ou ao pressionar **`Esc`**.

---

## 🎨 Estilização

### `reset.css`
Zera `margin` e `padding`, aplica `box-sizing: border-box` em tudo e remove os marcadores das listas.

### `global.css`
- **Tags de tipo**: a classe `.type` define o formato de pílula e as classes `.tipo-*` aplicam a cor oficial dos 18 tipos (normal, fire, water, electric, grass, ice, fighting, poison, ground, flying, psychic, bug, rock, ghost, dragon, dark, steel, fairy).
- **Scrollbar** personalizada em roxo (`#582965`).
- **Fundo animado**: `body::before` fixo, maior que a tela (`inset: -320px`), com `pokebolas.jpg` em blocos de 320px. A animação `mover-fundo` desloca exatamente 1 bloco, o que garante o loop sem corte. No modo escuro, o fundo escurece com `filter: brightness(0.25)`.
- **Menu hambúrguer**: painel flutuante com animação `abrir-menu` e variações para o modo escuro (hover rosa `#f95587`).

### `style.css`
- **Body**: largura máxima de 1280px, centralizado. O modo escuro troca o fundo para `#212121`.
- **Header**: flexbox com borda grossa escura e fundo vermelho, lembrando uma Pokédex.
- **Lista de cartões**: `flex-wrap` com `gap: 30px`, centralizada.
- **Cartão**: 200px de largura, fundo azul-acinzentado, borda roxa (`#5c0c7c`), cantos arredondados. No hover o cartão cresce (`scale(1.10)`) e muda para tom turquesa.
- **Descrição**: altura máxima de 80px com rolagem vertical.
- **Botões de forma**: roxos, distribuídos igualmente com `flex: 1`. O botão ativo fica rosa (`.ativo`).

### Paleta principal

| Uso | Cor |
|---|---|
| Roxo (botões, bordas) | `#582965`, `#5c0c7c` |
| Rosa (ativo, hover no escuro) | `#f95587` |
| Cartão (claro) | `#d8e3ec` |
| Cartão (hover) | `#96d9d6` |
| Fundo escuro | `#212121` |

### Fontes
As páginas importam **EB Garamond** e **Saira** do Google Fonts.

---

## ▶️ Como executar

Não há dependências nem etapa de build.

1. Organize os arquivos conforme a estrutura acima (CSS, JS e imagens dentro de `src/`).
2. Abra o `index.html` no navegador, ou use uma extensão como o *Live Server* do VS Code.
3. Use a pokébola no cabeçalho para navegar entre as gerações.

É necessário estar **online** para carregar as imagens dos Pokémon e as fontes.

---

## ➕ Como adicionar um novo Pokémon

1. Copie um bloco `li.cartao-pokemon` existente na página da geração.
2. Atualize número, nome, `alt` da imagem e link da `<a>`.
3. Preencha os `data-*` com as URLs das formas disponíveis (`data-shiny`, `data-mega`, `data-gmax`, `data-alola`, `data-galar`, `data-hisui`).
4. Deixe em `.botoes-imagem` **apenas** os botões das formas que o Pokémon tem.
5. Ajuste as classes de tipo em `ul.type` (por exemplo `tipo-fire`, `tipo-flying`).
6. Escreva a descrição em `p.descricao`. Para a 1ª geração, o arquivo `pokedex_kanto_completa.md` traz os resumos dos 151 Pokémon.

---

## 📌 Estado atual do projeto

| Página | Situação |
|---|---|
| Kanto (`index.html`) | Em andamento: 59 cartões criados, de 151 previstos |
| Gerações 2 a 9 | Cada uma com **1 cartão inicial** como modelo (Chikorita, Treecko, Turtwig, Victini, Chespin, Rowlet, Grookey, Sprigatito) |
| `responsive.css` | Vazio, sem media queries ainda |

---

## 🛠️ Pontos de atenção e melhorias sugeridas

- **Duplicação**: cabeçalho e menu se repetem nas 9 páginas. Uma evolução seria gerar os cartões a partir de um JSON ou da [PokéAPI](https://pokeapi.co).
- **Acessibilidade**: `alt` genérico nos ícones de tema e `aria-label` no botão de tema.

---

## 📚 Créditos

- Sprites e links: [Pokémon Database](https://pokemondb.net)
- Fontes: [Google Fonts](https://fonts.google.com)
- Pokémon e todos os nomes relacionados são marcas registradas da Nintendo, Game Freak e The Pokémon Company. Este é um projeto educacional, sem fins comerciais.
