import express from "express";

const router = express.Router();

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

// rota dinamica
router.get("/produtos/:id", (req, res) => {
    const { id } = req.params
    res.json({ name: "teclado XYZ", price: 90, id: id });
})


export default router;
