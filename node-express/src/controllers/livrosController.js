// importação do modelo Livro
// para ser chamado pelo controller
import livro from "../models/livro.js";

class LivrosController {
    static async listarLivros(req, res) {
        try {
            const listaLivros = await livro.find({}).populate('autor');
            res.status(200).json(listaLivros);
        } catch (error) {
            res.status(500).json({
                message: `${error.message} - "Erro ao trazer os livros"`
            })
        }
    }

    static async cadastrarLivros(req, res) {
        /* const novoLivro = req.body
        try {
            const autorEncontrado = await autor.findById(novoLivro.autor)
            const livroCompleto = { ...novoLivro, autor: { ...autorEncontrado._doc } } */ // colocamos em objeto, os dados do autor pois quando vem do banco ele vem no formato do mongo com outras coisas. Com o _doc ele pega onde esta os dados real de autor

            try{
                const livroCriado = await livro.create(req.body)
            res.status(200).json({
                message: "Novo livro cadastrado com sucesso",
                livro: livroCriado
            });
        } catch (error) {
            res.status(500).json({
                message: `${error.message} - "Erro ao cadastrar novo livro"`
            })
        }
    }

    static async listarLivrosPorId(req, res) {
        try {
            const id = req.params.id;
            const livroEncontrado = await livro.findById(id).populate('autor');
            res.status(200).json(livroEncontrado);
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Erro ao buscar livro por ID` });
        }
    };

    static async atualizarLivros(req, res) {
        try {
            const id = req.params.id
            await livro.findByIdAndUpdate(id, req.body);
            res.status(200).json({ message: "Livro atualizado com sucesso!" });
        } catch (error) {
            res.status(500).json({
                message: `${error.message} - "Erro ao atualizar o livro"`
            })
        }
    }

    static async deletarLivros(req, res) {
        try {
            const id = req.params.id
            await livro.findByIdAndDelete(id);
            res.status(200).json({ message: "Livro deletado com sucesso!" });
        } catch (error) {
            res.status(500).json({
                message: `${error.message} - "Erro ao deletar o livro"`
            })
        }
    }

    static async listarLivrosPorEditora(req, res) {
        try {
            const editora = req.query.editora //geralmente é chamado de query, aqui chamamos de editora
            const editoraEncontrada = await livro.find({editora: editora}) //propriedade de livros recebe nossa const
            res.status(200).json(editoraEncontrada);
        } catch (error) {
            res.status(500).json({
                message: `${error.message} - "Erro ao trazer a editora"`
            })
        }
    }
};

export default LivrosController;