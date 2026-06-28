/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 5) O Caçador de Domínios [cite: 152]: Crie uma função extrairDominio(email)[cite: 154]. Utilize indexOf('@') e slice() para extrair o domínio do e-mail[cite: 155, 156, 157].
 */

function extrairDominio(email) {
    let posicaoArroba = email.indexOf('@');
    if (posicaoArroba === -1) return null;
    return email.slice(posicaoArroba + 1);
}

console.log(extrairDominio("aluno.estudioso@universidade.edu.br")); // Esperado: "universidade.edu.br" [cite: 159]