/*
    O que precisamos fazer? - quando clicarmos no botão de troca de tema temos que
    alterar a cor do tema da página para as cores do tema claro ou do tema escuro

    - objetivo 1 - quando clicar no botão de troca de tema, adicionar a classe
    modo-escuro no body pra que os estilos do modo escuro sejam aplicados e mudar a
    imagem pra lua
    - passo 1 - pegar no JS o elemento HTML correspondente ao botão de troca de tema
    - passo 2 - dar um jeito de pegar no JS o elemento HTML corresponde ao body
    - passo 3 - dar um jeito de identificar o clique do usuário no botão de troca de
    tema
    - passo 4 - adicionar a classe modo-escuro no body
    - passo 5 - trocar a imagem do botão de alterar tema pra lua

    - objetivo 2 - quando clicar no botão de troca de tema, caso o body já tenha a classe
    modo-escuro, remover a classe pra mudar pro modo claro e mudar a imagem pro sol
    - passo 6 - verificar se o body já possui a classe dark-mode,
    - passo 7 - remover a classe do dark-mode do body
    - passo 7 - trocar a imagem do botão de alterar tema pra sol
*/


const botaoAlterarTema = document.getElementById("botao-alterar-tema");

const imagemBotaoTrocaDeTema = document.querySelector(".image-botao");

const body = document.querySelector("body");

botaoAlterarTema.addEventListener("click", () => {
    const modoEscuroAtivo = body.classList.contains("dark-mode");
    console.log(modoEscuroAtivo);

    body.classList.toggle("dark-mode");

    if (modoEscuroAtivo) {

        imagemBotaoTrocaDeTema.setAttribute("src", "./src/image/sun.png");
    } else {
        imagemBotaoTrocaDeTema.setAttribute("src", "./src/image/moon.png");
    }
});

document.addEventListener("click", (evento) => {
    const botao = evento.target.closest(".botao-alterar-imagem");
    if (!botao) return;

    const cartao = botao.closest(".cartao-pokemon");
    const imagem = cartao.querySelector(".gif");
    const forma = botao.dataset.forma;

    // guarda a imagem original na primeira vez
    if (!imagem.dataset.original) {
        imagem.dataset.original = imagem.src;
    }

    const jaAtivo = botao.classList.contains("ativo");

    // limpa tudo: volta à imagem original e desmarca os botões
    imagem.src = imagem.dataset.original;
    imagem.classList.remove("dynamax");
    cartao.querySelectorAll(".botao-alterar-imagem").forEach((b) => b.classList.remove("ativo"));

    // se clicou no botão que já estava ativo, fica só o reset
    if (jaAtivo) return;

    botao.classList.add("ativo");

    const urlDaForma = cartao.dataset[forma];

    if (urlDaForma) {
        imagem.src = urlDaForma;
    }

    // Dynamax comum (sem Gigamax): mantém a imagem e só aplica o efeito de tamanho
    if (forma === "gmax") {
        imagem.classList.add("dynamax");
    }
});

/* ===== Menu hambúrguer da pokébola ===== */
const botaoMenu = document.getElementById("botao-menu");
const menuGeracoes = document.getElementById("menu-geracoes");

function abrirMenu() {
    menuGeracoes.hidden = false;
    botaoMenu.setAttribute("aria-expanded", "true");
}

function fecharMenu() {
    menuGeracoes.hidden = true;
    botaoMenu.setAttribute("aria-expanded", "false");
}

botaoMenu.addEventListener("click", (evento) => {
    evento.stopPropagation();
    menuGeracoes.hidden ? abrirMenu() : fecharMenu();
});

// clicar fora do menu fecha
document.addEventListener("click", (evento) => {
    if (!menuGeracoes.hidden && !menuGeracoes.contains(evento.target)) {
        fecharMenu();
    }
});

// tecla Esc fecha
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") fecharMenu();
});