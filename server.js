
const express = require("express");
const app = express();

app.listen(3000, () => {
    console.log("API de Cursos Online rodando em http://localhost:3000");

app.use(express.json());
app.use(express.static("public"));

let cursos = [
    {
        id: 1,
        nome: "Java para Iniciantes",
        instrutor: "Carlos Oliveira",
        duracao: "40 horas",
        categoria: "Programação"
    },
    {
        id: 2,
        nome: "Excel Básico",
        instrutor: "Mariana Santos",
        duracao: "20 horas",
        categoria: "Informática"
    },
    {
        id: 3,
        nome: "Desenvolvimento Web",
        instrutor: "Pedro Costa",
        duracao: "60 horas",
        categoria: "Programação"
    }
];

app.get("/cursos", (req, res) => {
    res.json(cursos);
});

app.get("/cursos/buscar", (req, res) => {
    const nome = req.query.nome || "";

    const resultado = cursos.filter((curso) =>
        curso.nome.toLowerCase().includes(nome.toLowerCase())
    );

    res.json(resultado);
});

app.get("/cursos/:id", (req, res) => {
    const id = Number(req.params.id);

    const curso = cursos.find((curso) => curso.id === id);

    if (!curso) {
        return res.status(404).json({ mensagem: "Curso não encontrado" });
    }

    res.json(curso);
});

app.post("/cursos", (req, res) => {
    const { nome, instrutor, duracao, categoria } = req.body;

    if (!nome || !instrutor || !duracao || !categoria) {
        return res.status(400).json({
            mensagem: "Preencha todos os campos"
        });
    }

    const novoCurso = {
        id: Date.now(),
        nome,
        instrutor,
        duracao,
        categoria
    };

    cursos.push(novoCurso);

    res.status(201).json(novoCurso);
});

app.put("/cursos/:id", (req, res) => {
    const id = Number(req.params.id);

    const indice = cursos.findIndex((curso) => curso.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensagem: "Curso não encontrado" });
    }

    const { nome, instrutor, duracao, categoria } = req.body;

    cursos[indice] = {
        id,
        nome: nome || cursos[indice].nome,
        instrutor: instrutor || cursos[indice].instrutor,
        duracao: duracao || cursos[indice].duracao,
        categoria: categoria || cursos[indice].categoria
    };

    res.json(cursos[indice]);
});

app.delete("/cursos/:id", (req, res) => {
    const id = Number(req.params.id);

    const indice = cursos.findIndex((curso) => curso.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensagem: "Curso não encontrado" });
    }

    cursos.splice(indice, 1);

    res.json({ mensagem: "Curso excluído com sucesso" });
});

});
