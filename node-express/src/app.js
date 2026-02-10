import express from "express";
import conectaDB from "./config/dbConnect.js";
import routes from "./routes/index.js";

const conexao = await conectaDB();

conexao.on("erro", (error) => {
    console.log("Erro ao conectar o banco MongoDB", error)
});

conexao.once("open", () => {
    console.log("Conexão feita com sucesso!")
})

const app = express()
routes(app)

export default app;