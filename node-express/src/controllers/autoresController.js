// importação do modelo Autor
// para ser chamado pelo controller
import { autor } from "../models/autor.js";

class AutoresController {
    static async listarAutores(req, res) {
        try {
            const listaAutores = await autor.find({})
            res.status(200).json(listaAutores);
        } catch (error) {
            res.status(500).json({
                message: `${error.message} - "Erro ao trazer os autores"`
            })
        }
    }

    static async cadastrarAutor(req, res) {
        try {
            const novoAutor = await autor.create(req.body)
            res.status(200).json({
                message: "Novo autor cadastrado com sucesso",
                autor: novoAutor
            });
        } catch (error) {
            res.status(500).json({
                message: `${error.message} - "Erro ao cadastrar novo autor"`
            })
        }
    }

    static async listarAutorPorId(req, res) {
        try {
            const id = req.params.id;
            const autorEncontrado = await autor.findById(id);
            res.status(200).json(autorEncontrado);
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Erro ao buscar autor por ID` });
        }
    };

    static async atualizarAutor(req, res) {
        try {
            const id = req.params.id
            await autor.findByIdAndUpdate(id, req.body);
            res.status(200).json({message: "Autor atualizado com sucesso!"});
        } catch (error) {
            res.status(500).json({
                message: `${error.message} - "Erro ao atualizar o autor"`
            })
        }
    }

    static async deletarAutor(req, res) {
        try {
            const id = req.params.id
            await autor.findByIdAndDelete(id);
            res.status(200).json({ message: "Autor deletado com sucesso!" });
        } catch (error) {
            res.status(500).json({
                message: `${error.message} - "Erro ao deletar o autor"`
            })
        }
    }
};

export default AutoresController;