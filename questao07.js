/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 7) O Gerador de Crachás [cite: 169]: Crie uma função gerarCracha(nome, departamento, id)[cite: 171]. Concatene retornando "[ID] NOME: departamento" usando template strings ou +[cite: 172, 173, 174]. O nome deve ficar todo em maiúsculo[cite: 175].
 */

function gerarCracha(nome, departamento, id) {
    return `[${id}] ${nome.toUpperCase()}: ${departamento}`;
}

console.log(gerarCracha("Carlos", "TI", 404)); // Esperado: "[404] CARLOS: TI" [cite: 175]