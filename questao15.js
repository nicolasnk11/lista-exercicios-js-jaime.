/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 15) A Fábrica de Carros [cite: 279]: Crie uma classe Carro com constructor (marca, modelo, ano) e método obterDescricao()[cite: 281, 282, 283]. Instancie e teste no console[cite: 284].
 */

class Carro {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    obterDescricao() {
        return `Este carro é um ${this.marca} ${this.modelo} ano ${this.ano}`;
    }
}

const meuCarro = new Carro("Toyota", "Corolla", 2024);
console.log(meuCarro.obterDescricao()); // Esperado: Este carro é um Toyota Corolla ano 2024 [cite: 285]

const outroCarro = new Carro("Honda", "Civic", 2022);
console.log(outroCarro.obterDescricao());
