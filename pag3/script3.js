
const resultadoEl = document.getElementById('resultado');

// 1. Estrutura if/else e operador ternário
function verificarIdade() {
    const idade = parseInt(document.getElementById('idadeInput').value);
    let mensagem;

    if (idade >= 18) {
        mensagem = "Você é maior de idade.";
    } else {
        mensagem = "Você é menor de idade.";
    }

    // Exemplo com operador ternário (faz a mesma coisa que o if/else acima)
    let status = (idade >= 18) ? "Pode dirigir." : "Não pode dirigir.";

    resultadoEl.innerText = mensagem + " " + status;
}

// 2. Estrutura switch case
function verificarCor() {
    const cor = document.getElementById('corInput').value.toLowerCase();
    let feedback;

    switch (cor) {
        case 'vermelho':
            feedback = "Vermelho é a cor da paixão!";
            break;
        case 'azul':
            feedback = "Azul é a cor do céu!";
            break;
        default:
            feedback = "Cor não reconhecida. Tente 'vermelho' ou 'azul'.";
    }

    resultadoEl.innerText = feedback;
}
