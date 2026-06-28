/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 2) Inversão de Array [cite: 129]: Crie uma função chamada inverterArray(lista) que inverta a ordem dos elementos de um array sem usar o método nativo reverse()[cite: 131].
 */

function inverterArray(lista) {
    let tamanho = lista.length;
    let metade = Math.floor(tamanho / 2);

    for (let i = 0; i < metade; i++) { // Percorre apenas metade [cite: 132]
        let temp = lista[i]; // Variável temp obrigatória dentro do laço [cite: 134]
        lista[i] = lista[tamanho - 1 - i]; // Troca os elementos [cite: 133]
        lista[tamanho - 1 - i] = temp;
    }
    return lista;
}

console.log(inverterArray([10, 20, 30, 40])); // Esperado: [40, 30, 20, 10] [cite: 135]