/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 6) A Porta de Segurança [cite: 160]: Escreva uma função verificarAcesso(senhaDigitada, senhaCadastrada)[cite: 163]. Remova espaços com trim() e ignore maiúsculas/minúsculas na comparação[cite: 164, 165, 167].
 */

function verificarAcesso(senhaDigitada, senhaCadastrada) {
    let s1 = senhaDigitada.trim().toLowerCase();
    let s2 = senhaCadastrada.trim().toLowerCase();
    return s1 === s2;
}

console.log(verificarAcesso(" Secreta123", "secreta123")); // Esperado: true [cite: 168]