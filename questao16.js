/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 16) O Simulador de Conta Bancária [cite: 286]: Crie classe ContaBancaria com titular e saldo(0)[cite: 290, 291]. Adicione métodos depositar(valor) e sacar(valor) validando saldo suficiente[cite: 292, 294, 295].
 */

class ContaBancaria {
    constructor(titular) {
        this.titular = titular;
        this.saldo = 0;
    }

    depositar(valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    }

    sacar(valor) {
        if (this.saldo >= valor) {
            this.saldo -= valor;
        } else {
            console.log(`Saldo insuficiente para o saque de R$ ${valor}`);
        }
    }
}

const minhaConta = new ContaBancaria("Prof. Wellington");
minhaConta.depositar(100);
minhaConta.sacar(150); // Deve exibir aviso de saldo insuficiente [cite: 297, 298]