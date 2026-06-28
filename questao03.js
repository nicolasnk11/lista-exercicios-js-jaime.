/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 3) O Filtro de Elementos [cite: 136]: Crie uma função chamada filtrarPares(numeros) que receba um array de números inteiros[cite: 139]. Utilize um laço for clássico e retorne um novo array só com os pares[cite: 140, 141, 142].
 */

function filtrarPares(numeros) {
    let pares = [];
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            pares.push(numeros[i]);
        }
    }
    return pares;
}

console.log(filtrarPares([3, 8, 15, 22, 42, 7])); // Esperado: [8, 22, 42] [cite: 143]