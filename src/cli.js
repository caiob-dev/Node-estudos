import fs from 'fs';
import tratarErro from './error/functionErro.js';
import { contaPalavras } from './index.js';
import { montarSaidaArquivo } from './helpers.js';

import { Command } from 'commander';
import path from 'path';
import chalk from 'chalk';

const programa = new Command();
programa
.version('0.0.1')
.option('-t, --texto <string>', 'caminho do texto a ser processado')
.option('-d, --destino <string>', 'caminho da pasta onde salvar o arquivo de resultados')
.action((options) => {
    const {texto, destino} = options;
    if (!texto || !destino) {
        console.error(chalk.red("Erro, favor especificar caminho de origem e de destino"))
        programa.help();
        return;
    }

    try {
        const caminhoTexto = path.resolve(texto);
        const caminhoDestino = path.resolve(destino);
        processarArquivo(caminhoTexto, caminhoDestino);
        console.log(chalk.green("Texto processado com sucesso!"));
    } catch (error) {
        console.log("Ocorreu um erro no processamento", error);
    }
})

programa.parse()

function processarArquivo(texto, destino) {
    fs.readFile(texto, 'utf-8', (erro, texto) => {
        try {
            if (erro) throw erro;
            const resultado = contaPalavras(texto);
            criarESalvarArquivo(resultado, destino);
        } catch (erro) {
            console.log(tratarErro(erro));
        }
    })
}

async function criarESalvarArquivo(listaPalavras, endereco) {
    const arquivoNovo = `${endereco}/resultado.txt`
    const textoPalavras = montarSaidaArquivo(listaPalavras);

    try {
        await fs.promises.writeFile(arquivoNovo, textoPalavras);
        console.log('Arquivo criado')
    } catch (error) {
        throw error;
    }
}

/* function criarESalvarArquivo(listaPalavras, endereco) {
    const arquivoNovo = `${endereco}/resultado2.txt`
    const textoPalavras = JSON.stringify(listaPalavras);

    fs.promises.writeFile(arquivoNovo, textoPalavras)
    .then(() => console.log('arquivo criado'))
    .catch((error) => {
        throw error;
    })
    .finally(() => console.log('Operação finalizada'));
} */