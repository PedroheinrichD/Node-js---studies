import express from 'express';
import helmet from 'helmet';
import path from 'path';

const app = express();
app.use(helmet()); // é um middleware de segurança padrão
app.use(express.json()) // configurando para que retorne por padrao JSON

// Libera todos os arquivos da pasta public para serem acessados diretamente pela URL no navegador, sem precisar criar rotas manuais.
app.use(express.static(path.join(import.meta.dirname, '../public/'))); 

// primeiro parametro é onde o servidor vai iniciar / = paginal principal 
app.get('/', (req, res) => {
    const nome: string = "Pedro";
    const idade: number = 21;

    res.json({ nome, idade }) // {"nome":"Pedro","idade":21}
});

app.listen(3000, () => {
    console.log("O servidor está rodando na porta 3000");
});