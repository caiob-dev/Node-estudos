function filtrarOcorrencias(paragrafo) {
    return Object.keys(paragrafo).filter(chave => paragrafo[chave] > 1);
}

function montarSaidaArquivo(listaPalavras) {
    let textoFinal = '';
    listaPalavras.forEach((paragrafo, index) => {
        const duplicadas = filtrarOcorrencias(paragrafo).join(', ');
        textoFinal += `Palavras duplicas no parágrafo ${index + 1}: ${duplicadas} \n`
    })

    return textoFinal;
}

export {montarSaidaArquivo}