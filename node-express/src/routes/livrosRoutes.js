import express from "express"
import LivrosController from "../controllers/livrosController.js"

const routes = express.Router()

routes.get("/livros", LivrosController.listarLivros);
routes.post("/livros", LivrosController.cadastrarLivros);
routes.get("/livros/search", LivrosController.listarLivrosPorEditora);
routes.get("/livros/:id", LivrosController.listarLivrosPorId);
routes.put("/livros/:id", LivrosController.atualizarLivros);
routes.delete("/livros/:id", LivrosController.deletarLivros);

export default routes;

//busca search?nome-da-query= o que busca