/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 11) A Lista de Compras [cite: 208]: Dado o array let carrinho = ["Maçã", "Pão", "Leite", "Café"][cite: 210]. Utilize forEach() para exibir a posição do item e seu nome (ex: Produto 1: Maçã)[cite: 211, 212, 213].
 */

let carrinho = ["Maçã", "Pão", "Leite", "Café"];

carrinho.forEach((item, index) => {
    console.log(`Produto ${index + 1}: ${item}`);
});