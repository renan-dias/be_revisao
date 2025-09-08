const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json);

let tarefas = [
    {id: 1, descricao: "Estudar para prova", status: true},
    {id: 2, descricao: "Dar banho no cachorro", status: false},
];

app.get("/", (req, res) => {
    res.send("<h1>Teste</h1>");
});

app.get("/tarefas", (req, res) => {
    res.send("<h1>Tarefas</h1>");
});