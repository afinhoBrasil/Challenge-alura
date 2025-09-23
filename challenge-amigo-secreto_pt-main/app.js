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
        console.log("Amigo adicionado:", nome)
    }

    console.log("Lista de amigos:", amigos);
}

