const url = 'http://localhost:3000/tarefas';
const tarefas = [];
let tarefaAtual = null;

carregarTarefas();

function carregarTarefas() {
    fetch(url + '/listar')
        .then(response => response.json())
        .then(data => {
            tarefas.length = 0;
            tarefas.push(...data);
            listarCards();
        })
        .catch(() => alert('Problemas com a conexão da API'));
}

function listarCards() {
    const container = document.querySelector('main');
    container.innerHTML = '';

    tarefas.forEach(tarefa => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <h3>${tarefa.nome}</h3>
            <img src="${tarefa.imagem}" alt="${tarefa.nome}">
        `;

        card.onclick = () => abrirTarefa(tarefa);
        container.appendChild(card);
    });
}

function abrirTarefa(tarefa) {
    tarefaAtual = tarefa;

    document.getElementById("tituloTarefa").innerText = tarefa.nome;
    document.getElementById("imgTarefa").src = tarefa.img;
    document.getElementById("nomeEdit").value = tarefa.nome;
    document.getElementById("inicioEdit").value = tarefa.dataInicio;
    document.getElementById("finalEdit").value = tarefa.dataFinal;
    document.getElementById("imgEdit").value = tarefa.img;
    document.getElementById("descricaoEdit").value = tarefa.descricao;

    document.getElementById("detalhes").classList.remove('oculto');
}

document.getElementById("imgEdit").addEventListener("input", () => {
    document.getElementById("imgTarefa").src = document.getElementById("imgEdit").value;
});

document.querySelector("#formCad").addEventListener('submit', function (e) {
    e.preventDefault();

    const novaTarefa = {
        nome: document.getElementById("nome").value,
        dataInicio: document.getElementById("inicio").value,
        dataFinal: document.getElementById("final").value,
        img: document.getElementById("urlImagem").value,
        descricao: document.getElementById("descricao").value
    };

    fetch(url + "/cadastrar", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(novaTarefa)
    })
        .then(() => {
            alert("Tarefa adicionada com sucesso!");
            document.getElementById("cadastro").classList.add('oculto');
            carregarTarefas();
        })
        .catch(() => alert("Erro ao salvar tarefa!"));
});

function salvarEdicao() {
    const tarefaEditada = {
        nome: document.getElementById("nomeEdit").value,
        dataInicio: document.getElementById("inicioEdit").value,
        dataFinal: document.getElementById("finalEdit").value,
        img: document.getElementById("imgEdit").value,
        descricao: document.getElementById("descricaoEdit").value
    };

    fetch(url + "/atualizar/" + tarefaAtual.id, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(tarefaEditada)
    })
        .then(res => {
            if (!res.ok) throw new Error();
            return res.json();
        })
        .then(() => {
            alert("Tarefa atualizada com sucesso!");
            document.getElementById("detalhes").classList.add("oculto");
            carregarTarefas();
        })
        .catch(() => alert("Erro ao editar tarefa!"));
}

function excluirTarefaAtual() {
    if (!confirm("Deseja excluir a tarefa?")) return;

    fetch(url + "/excluir/" + tarefaAtual.id, {
        method: 'DELETE'
    })
        .then(() => {
            alert("Tarefa excluída com sucesso!");
            document.getElementById("detalhes").classList.add("oculto");
            carregarTarefas();
        })
        .catch(() => alert("Erro ao excluir tarefa!"));
}