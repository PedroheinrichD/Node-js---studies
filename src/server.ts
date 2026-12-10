// focado em configuração do servidor http

import express from 'express';
import helmet from 'helmet';
import path from 'path';
import router from './routes/index.js';
import { errorHandler, notFoundReq } from './routes/errorHandler.js';


const app = express();
app.use(helmet()); // é um middleware de segurança padrão
app.use(express.json()) // configurando para que retorne por padrao JSON

app.use("/", router);
app.use(notFoundReq);
app.use(errorHandler);


// Libera todos os arquivos da pasta public para serem acessados diretamente pela URL no navegador, sem precisar criar rotas manuais.
app.use(express.static(path.join(import.meta.dirname, '../public/'))); 

app.listen(3000, () => {
    console.log("O servidor está rodando na porta 3000");
});