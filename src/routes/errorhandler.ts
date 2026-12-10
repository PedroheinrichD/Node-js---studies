import type { RequestHandler } from "express";

export const notFoundReq:RequestHandler = (req, res) => {
    res.status(404);
    res.json({error: "Route not found"})
}