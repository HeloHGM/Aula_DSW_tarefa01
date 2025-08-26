
const planetas = ["Mercúrio", "Vênus", "Terra", "Marte", "Júpiter"];

// 1. Loop 'for...of' (itera sobre os valores)
const listaForOf = document.getElementById('lista-for-of');
for (const planeta of planetas) {
    const item = document.createElement('li');
    item.textContent = planeta;
    listaForOf.appendChild(item);
}

// 2. Loop 'for...in' (itera sobre os índices)
const listaForIn = document.getElementById('lista-for-in');
for (const indice in planetas) {
    listaForIn.innerHTML += `<p>O planeta no índice ${indice} é ${planetas[indice]}.</p>`;
}

// 3. Loop 'while'
const contagemWhile = document.getElementById('contagem-while');
let contador = 5;
while (contador > 0) {
    contagemWhile.innerHTML += `<p>Tempo restante: ${contador}...</p>`;
    contador--; // Decrementa o contador para evitar um loop infinito
}
contagemWhile.innerHTML += `<p>Lançar!</p>`;
