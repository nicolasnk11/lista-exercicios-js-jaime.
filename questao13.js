/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 13) O Relatório do Painel [cite: 239]: Crie um array usuarios com 3 objetos[cite: 243]. Utilize forEach() para exibir uma mensagem apenas para os ativos no sistema[cite: 245, 246, 247].
 */

let usuarios = [
    { id: 1, nome: "Wellington", ativo: true },
    { id: 2, nome: "Ana", ativo: false },
    { id: 3, nome: "Carlos", ativo: true }
]; // [cite: 249, 250, 251, 252, 253, 254, 258, 259]

usuarios.forEach(usuario => {
    if (usuario.ativo) {
        console.log(`Usuário Ativo: ${usuario.nome} (ID: ${usuario.id})`);
    }
});