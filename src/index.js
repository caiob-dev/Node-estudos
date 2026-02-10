export function contaPalavras(texto) {
    const paragrafos = extrairPalavras(texto);
    const contagem = paragrafos.flatMap((paragrafo) => {
        if (!paragrafo) return [];
        return verificarPalavrasDuplicadas(paragrafo);
    })
    return contagem;
}

function extrairPalavras(texto) {
    return texto.toLowerCase().split('\n');
}

function limparPalavras(palavra) {
    return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
}

function verificarPalavrasDuplicadas(texto) {
    const paragrafo = texto.split(' ');
    const resultado = {}

    paragrafo.forEach(palavra => {
        if (palavra.length >= 3) {
            const palavraLimpa = limparPalavras(palavra)
            resultado[palavraLimpa] = (resultado[palavraLimpa] || 0) + 1;
        }
    });

    return resultado;
}