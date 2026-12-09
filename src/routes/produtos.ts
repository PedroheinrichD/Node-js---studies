import express from 'express'

const router = express.Router();

// o "/" já significa o /produtos que definimos nas configuração de uso da rota
router.get("/:id", (req, res) => {
    const { id } = req.params
    res.json({ name: "teclado XYZ", price: 90, id: id });
})

export default router