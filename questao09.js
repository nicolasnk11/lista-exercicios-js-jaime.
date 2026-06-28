/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 9) O Mensageiro Poliglota [cite: 187]: Escreva uma função saudarUsuario(nome, idioma = "pt")[cite: 190]. Retorne a saudação correta baseada no idioma passado (pt, en, es)[cite: 192, 193, 194, 195].
 */

function saudarUsuario(nome, idioma = "pt") {
    if (idioma === "pt") {
        return `Olá, ${nome}!`;
    } else if (idioma === "en") {
        return `Hello, ${nome}!`;
    } else if (idioma === "es") {
        return `¡Hola, ${nome}!`;
    }
    return `Olá, ${nome}!`; // Fallback
}

console.log(saudarUsuario("Ana")); // Esperado: "Olá, Ana!" [cite: 198]
console.log(saudarUsuario("Ana", "en"));
