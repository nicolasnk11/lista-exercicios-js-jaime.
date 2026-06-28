/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 12) O Inventário de Produtos [cite: 229]: Crie um objeto literal produto com nome, preco e emEstoque[cite: 232, 233]. Adicione o método calcularTotalEstoque(quantidadeDesejada) e imprima usando Template Strings[cite: 234, 235, 236].
 */

const produto = {
    nome: "Teclado Mecânico",
    preco: 250,
    emEstoque: true,
    calcularTotalEstoque: function(quantidadeDesejada) {
        return this.preco * quantidadeDesejada;
    }
};

let qtd = 3;
console.log(`O valor para ${qtd} unidades de ${produto.nome} é R$ ${produto.calcularTotalEstoque(qtd)}`); 
// Esperado: O valor para 3 unidades de Teclado Mecânico é R$ 750 [cite: 237]