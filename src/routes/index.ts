// router main
import express from "express";
import routerProdutos from './produtos.js'
import { verificarAcesso } from "../middlewares/auth.js";

const router = express.Router();
router.use("/produtos", routerProdutos);


//rotas
// primeiro parametro é onde o servidor vai iniciar / = paginal principal 
router.get('/', (req, res) => {
    const nome: string = "Pedro";
    const idade: number = 21;

    res.json({ nome, idade }) // {"nome":"Pedro","idade":21}
});

router.get("/ping", (req, res) => {
    res.json({ pong: true })
})

// rota com verificação de token
router.get("/post/user", verificarAcesso, (req, res) => {
    const user:string = "Pedro Heinrich Alves Dias"
    const password:string = "pedro123"

    res.json({ user, password })
});


export default router;
