import express from 'express';

const app = express();

// primeiro parametro é onde o servidor vai iniciar / = paginal principal 
app.get('/', (req, res) => {
    res.send("Hello world");
});

app.listen(3000, () => {
    console.log("O servidor está rodando na porta 3000");
});