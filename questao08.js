/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 8) A Calculadora de Descontos [cite: 176]: Crie uma função calcularPrecoFinal(valorProduto, porcentagemDesconto)[cite: 179]. Calcule o desconto e retorne o valor final[cite: 180, 181, 182].
 */

function calcularPrecoFinal(valorProduto, porcentagemDesconto) {
    let desconto = valorProduto * (porcentagemDesconto / 100);
    return valorProduto - desconto;
}

console.log(calcularPrecoFinal(150, 20)); // Esperado: 120 [cite: 186]