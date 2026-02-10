import express from "express"
import AutoresController from "../controllers/autoresController.js"

const routes = express.Router()

routes.get("/autores", AutoresController.listarAutores);
routes.post("/autores", AutoresController.cadastrarAutor);
routes.get("/autores/:id", AutoresController.listarAutorPorId);
routes.put("/autores/:id", AutoresController.atualizarAutor);
routes.delete("/autores/:id", AutoresController.deletarAutor);

export default routes;