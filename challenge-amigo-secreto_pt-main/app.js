//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

function adicionarAmigo() {
    let nome = document.querySelector("#amigo").value.trim();

    if (nome === "") {
        alert("Por favor, digite um nome.");
        return;
    }

    if (amigos.includes(nome)) {
        alert("Esse amigo já está na lista.");
    } else {
        amigos.push(nome);
        console.log("Amigo adicionado:", nome);
        document.querySelector("#amigo").value = "";
        atualizarLista();
    }

    console.log("Lista de amigos:", amigos);
}
function atualizarLista() {
    let lista = document.querySelector("#listaAmigos");
    if (!lista) {
        console.error("Elemento com ID 'listaAmigos' não encontrado.");
        return;
    }
    lista.innerHTML = "";
     amigos.forEach(function(nome) {
        let item = document.createElement("li");
        item.textContent = nome;
        lista.appendChild(item)
    });
}
function sortearAmigo() {
    // 1. Validar se há amigos disponíveis
    if (amigos.length === 0) {
        alert("A lista de amigos está vazia. Adicione pelo menos um nome.");
        return;
    }

    // 2. Gerar um índice aleatório
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // 3. Obter o nome sorteado
    let nomeSorteado = amigos[indiceAleatorio];

    // 4. Mostrar o resultado
    let elementoResultado = document.getElementById("resultado");
    elementoResultado.innerHTML = `<li>🎉 Amigo sorteado: <strong>${nomeSorteado}</strong></li>`;
}