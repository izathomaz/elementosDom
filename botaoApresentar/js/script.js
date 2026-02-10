function criarQuadrados() {
    const quadradoAzul = document.createElement("div");
    quadradoAzul.classList.add("quadrado-azul");

    const quadradoVermelho = document.createElement("div");
    quadradoVermelho.classList.add("quadrado-vermelho");

    quadradoAzul.appendChild(quadradoVermelho);
    document.body.appendChild(quadradoAzul);
}