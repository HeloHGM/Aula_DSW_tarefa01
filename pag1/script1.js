
// 1. Declaração de Variáveis (var, let, const)
var nomeAntigo = "Forma antiga (var)"; // Escopo de função
let nomeModerno = "Forma moderna (let)"; // Escopo de bloco
const PI = 3.14159; // Constante, não pode ser alterada

alert("Vamos explorar variáveis e tipos de dados!");

// 2. Tipos de Dados e `typeof`
let texto = "Olá, mundo!";
let numero = 42;
let ehEstudante = true;
let itens = ["livro", "caneta", "caderno"];
let valorNulo = null;
let valorIndefinido;

// Exibindo os tipos no console do navegador
console.log("Tipo da variável 'texto':", typeof texto); // string
console.log("Tipo da variável 'numero':", typeof numero); // number
console.log("Tipo da variável 'ehEstudante':", typeof ehEstudante); // boolean
console.log("Tipo da variável 'itens':", typeof itens); // object (Arrays são um tipo de objeto)
console.log("Tipo da variável 'valorNulo':", typeof valorNulo); // object (uma peculiaridade do JS)
console.log("Tipo da variável 'valorIndefinido':", typeof valorIndefinido); // undefined

// 3. Interação com o usuário (prompt, confirm, alert)
let nomeUsuario = prompt("Qual é o seu nome?");
let confirmacao = confirm("Você confirma que seu nome é " + nomeUsuario + "?");

if (confirmacao) {
    alert("Olá, " + nomeUsuario + "! Seja bem-vindo(a).");
} else {
    alert("Ok, vamos chamar você de 'Visitante'.");
}
