// router main
import express from "express";
import routerProdutos from './produtos.js'

const router = express.Router();
router.use("/produtos", routerProdutos);


//rotas
// primeiro parametro é onde o servidor vai iniciar / = paginal principal 
router.get('/', (req, res) => {
    const nome: string = "Pedro";
    const idade: number = 21;

    res.json({ nome, idade }) // {"nome":"Pedro","idade":21}
});

// rota estatica estatica
router.get("/posts/2", (req, res) => {
    const title:string = "titulo do post"
    const body:string = "corpor do post"

    res.json({ title, body })
});


export default router;
