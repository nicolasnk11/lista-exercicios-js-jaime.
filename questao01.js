/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 1) O Detetive de Divisores [cite: 103]: Escreva uma função chamada contarDivisores(n) que recebe um número inteiro positivo e retorna quantos divisores ele tem[cite: 105]. Use a estratégia do Trial Division Algorithm (indo de 1 até a raiz de n)[cite: 107, 108].
 */

function contarDivisores(n) {
    let contDivisores = 0;
    let limite = Math.sqrt(n);

    for (let i = 1; i <= limite; i++) {
        if (n % i === 0) { // Encontrou um divisor [cite: 114]
            let j = n / i; // Parceiro dele [cite: 115]
            if (i !== j) {
                contDivisores += 2; // Soma 2 se forem distintos [cite: 116]
            } else {
                contDivisores += 1; // Soma 1 se for quadrado perfeito [cite: 117]
            }
        }
    }
    return contDivisores;
}

console.log("Divisores de 36:", contarDivisores(36)); // Esperado: 9