/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 14) A Média da Turma [cite: 263]: Crie calcularMediaTurma(listaAlunos)[cite: 264]. Acumule as notas, calcule a média e retorne usando .toFixed(1)[cite: 266, 267].
 */

function calcularMediaTurma(listaAlunos) {
    if (listaAlunos.length === 0) return "0.0";
    
    let soma = 0;
    listaAlunos.forEach(aluno => {
        soma += aluno.nota;
    });
    
    let media = soma / listaAlunos.length;
    return media.toFixed(1);
}

let alunos = [
    { nome: "Tiago", nota: 8.5 },
    { nome: "Beatriz", nota: 9.0 },
    { nome: "Lucas", nota: 6.5 }
]; // [cite: 270, 271, 272, 273, 274, 275, 276]

console.log(calcularMediaTurma(alunos)); // Esperado: 8.0 [cite: 278]