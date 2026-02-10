import mongoose from "mongoose";
import { autorSchema } from "./autor.js";

const livrosSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    titulo: { type: String, required: true },
    editora: { type: String },
    preco: { type: Number },
    paginas: { type: String },
    autor: {
        type: mongoose.Schema.Types.ObjectId, //tipo, id
        ref: "autores", //ref a coleção
        required: true // obrigatório
    }
}, { versionKey: false });

const livro = mongoose.model('livros', livrosSchema);

export default livro