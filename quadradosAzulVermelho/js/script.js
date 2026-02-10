function criarAzul() {
    const quadrado = document.createElement("div");

    quadrado.classList.add("quadrado");
    quadrado.classList.add("azul");

    document.body.appendChild(quadrado);
}

function criarVermelho() {
    const quadrado = document.createElement("div");

    quadrado.classList.add("quadrado");
    quadrado.classList.add("vermelho");

    document.body.appendChild(quadrado);
}
