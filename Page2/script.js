const regras = document.querySelector(".regras");
const jogo = document.querySelector(".jogo");
const gameplay = document.querySelector(".gameplay");
const resultado = document.querySelector(".result");
const pontuacao = document.querySelector(".pontuacao");
const test = document.querySelector(".test");
const test1 = document.querySelector(".test1");
const fim = document.querySelector(".fim");

let score = 0;

const escolhas = ["pedra", "papel", "tesoura"];

const imagens = {
    pedra: "../images/icon-rock.svg",
    papel: "../images/icon-paper.svg",
    tesoura: "../images/icon-scissors.svg"
};

function mostrarRegras() {
    regras.style.display = "flex";
}

function fecharRegras() {
    regras.style.display = "none";
}

function gerar(carta) {

    document.querySelectorAll(".opcao").forEach(btn => {
        btn.disabled = true;
    });

    const jogador =
        escolhas[Math.floor(Math.random() * 3)];

    const computador =
        escolhas[Math.floor(Math.random() * 3)];

    carta.classList.add("virada");

    setTimeout(() => {

        const img = carta.querySelector("img");

        img.src = imagens[jogador];

        carta.classList.add("revelada");

    }, 400);

    setTimeout(() => {

        jogo.style.display = "none";
        gameplay.style.display = "flex";

        test.innerHTML = jogador;
        test1.innerHTML = computador;

        resolver(jogador, computador);

    }, 900);
}

function resolver(jogador, computador) {

    if (
        (jogador === "pedra" && computador === "tesoura") ||
        (jogador === "papel" && computador === "pedra") ||
        (jogador === "tesoura" && computador === "papel")
    ) {

        resultado.innerHTML = "VOCÊ GANHOU";
        score++;
        pontuacao.innerHTML = score;

    }
    else if (
        (jogador === "pedra" && computador === "papel") ||
        (jogador === "papel" && computador === "tesoura") ||
        (jogador === "tesoura" && computador === "pedra")
    ) {

        resultado.innerHTML = "VOCÊ PERDEU";

    }
    else {

        resultado.innerHTML = "EMPATE";

    }

    fim.style.display = "flex";
}

function reset() {

    gameplay.style.display = "none";
    jogo.style.display = "flex";

    resultado.innerHTML = "";
    test.innerHTML = "";
    test1.innerHTML = "";

    fim.style.display = "none";

    document.querySelectorAll(".opcao").forEach(carta => {

        carta.disabled = false;

        carta.classList.remove("virada");
        carta.classList.remove("revelada");

        const img = carta.querySelector("img");

        img.src = "../images/backcard.png";

    });

}