
// 1. Array para armazenar os itens
const listaDeCompras = ["Maçã", "Pão"];

// 2. Função para renderizar (desenhar) a lista na tela
function renderizarLista() {
    const listaUL = document.getElementById('lista-compras');
    listaUL.innerHTML = ""; // Limpa a lista antes de redesenhar

    for (const item of listaDeCompras) {
        const itemLI = document.createElement('li');
        itemLI.textContent = item;
        listaUL.appendChild(itemLI);
    }
}

// 3. Função para adicionar um novo item ao array
function adicionarItem() {
    const input = document.getElementById('itemInput');
    const novoItem = input.value;

    if (novoItem.trim() !== "") { // Verifica se o campo não está vazio
        // Usando a função push para adicionar ao final do array
        listaDeCompras.push(novoItem);
        input.value = ""; // Limpa o campo de texto
        renderizarLista(); // Atualiza a lista na tela
    } else {
        alert("Por favor, digite um item válido.");
    }
}

// Chama a função uma vez no início para mostrar os itens iniciais
renderizarLista();
