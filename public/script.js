
const form = document.getElementById("formCurso");
const lista = document.getElementById("listaCursos");

async function carregarCursos() {
    const resposta = await fetch("/cursos");
    const cursos = await resposta.json();

    mostrarCursos(cursos);
}

function mostrarCursos(cursos) {
    lista.innerHTML = "";

    cursos.forEach((curso) => {
        lista.innerHTML += `
            <div class="curso">
                <h3>${curso.nome}</h3>
                <p>Instrutor: ${curso.instrutor}</p>
                <p>Duração: ${curso.duracao}</p>
                <p>Categoria: ${curso.categoria}</p>
                <button onclick="editarCurso(${curso.id})">Editar</button>
                <button onclick="excluirCurso(${curso.id})">Excluir</button>
            </div>
        `;
    });
}

form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const novoCurso = {
        nome: document.getElementById("nome").value,
        instrutor: document.getElementById("instrutor").value,
        duracao: document.getElementById("duracao").value,
        categoria: document.getElementById("categoria").value
    };

    await fetch("/cursos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(novoCurso)
    });

    form.reset();
    carregarCursos();
});

document.getElementById("btnPesquisar").addEventListener("click", async () => {
    const nome = document.getElementById("pesquisa").value;

    const resposta = await fetch(`/cursos/buscar?nome=${encodeURIComponent(nome)}`);
    const cursos = await resposta.json();

    mostrarCursos(cursos);
});

document.getElementById("btnListar").addEventListener("click", carregarCursos);

async function excluirCurso(id) {
    await fetch(`/cursos/${id}`, {
        method: "DELETE"
    });

    carregarCursos();
}

async function editarCurso(id) {
    const resposta = await fetch(`/cursos/${id}`);
    const curso = await resposta.json();

    const nome = prompt("Nome do curso:", curso.nome);
    const instrutor = prompt("Instrutor:", curso.instrutor);
    const duracao = prompt("Duração:", curso.duracao);
    const categoria = prompt("Categoria:", curso.categoria);

    if (nome && instrutor && duracao && categoria) {
        await fetch(`/cursos/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nome,
                instrutor,
                duracao,
                categoria
            })
        });

        carregarCursos();
    }
}

carregarCursos();
