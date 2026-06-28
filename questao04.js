/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 4) O Padronizador de Nomes [cite: 145]: Crie uma função formatarNome(nomeBaguncado)[cite: 148]. A primeira letra deve ser maiúscula e o restante minúscula[cite: 149, 150].
 */

function formatarNome(nomeBaguncado) {
    if (!nomeBaguncado) return "";
    let primeiraLetra = nomeBaguncado.charAt(0).toUpperCase();
    let resto = nomeBaguncado.slice(1).toLowerCase();
    return primeiraLetra + resto; // Concatena e retorna [cite: 151]
}

console.log(formatarNome("mArIA")); // Esperado: "Maria" [cite: 151]