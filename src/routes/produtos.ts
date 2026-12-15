import express from 'express'

const router = express.Router();

// o "/" já significa o /produtos que definimos nas configuração de uso da rota
router.get("/:id", (req, res) => {
    console.log("Parametro", req.params);
    console.log("Query", req.query);

    const { id } = req.params
    res.json({ name: "teclado XYZ", price: 90, id: id });
});

// vendo qual dado vem no body da requisicao
router.post("/", (req, res) => {
    console.log("Body", req.body);
});

export default router