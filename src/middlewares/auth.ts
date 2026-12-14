import type { RequestHandler } from "express";

export const verificarAcesso: RequestHandler = (req, res, next) => {
    const token = req.headers.authorization;

    if(!token){
        res.status(401).json({erro: "acesso não autorizado"})
        return; // Encerra a execução aqui e não chama o next()
    }

    // Tudo certo, libera para a rota continuar:
    next();
}

/* req.headers é o objeto onde o Express guarda todos os metadados */