
const container = document.getElementById('container-resultados');

// Função para adicionar resultados na tela
function mostrarResultado(titulo, valor) {
    container.innerHTML += `
        <div class="resultado">
            <h3>${titulo}</h3>
            <p>${valor}</p>
        </div>
    `;
}

// 1. Operadores Matemáticos
let a = 10;
let b = 4;
mostrarResultado("Soma (10 + 4)", a + b);
mostrarResultado("Resto da divisão (10 % 4)", a % b);

// 2. Operadores Lógicos (&& e ||)
let temSol = true;
let ehFimDeSemana = false;
mostrarResultado("Tem sol E é fim de semana? (&&)", temSol && ehFimDeSemana);
mostrarResultado("Tem sol OU é fim de semana? (||)", temSol || ehFimDeSemana);

// 3. Operador de Igualdade Estrita (===)
let numString = "5";
let numNumero = 5;
mostrarResultado("O texto '5' é estritamente igual ao número 5? (===)", numString === numNumero);

// 4. Biblioteca Math
let numeroParaRaiz = 81;
mostrarResultado("Raiz quadrada de 81 (Math.sqrt)", Math.sqrt(numeroParaRaiz));
mostrarResultado("Número aleatório entre 0 e 1 (Math.random)", Math.random());
