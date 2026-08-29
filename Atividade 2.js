let nomeAluno = prompt("Digite o nome do aluno:");

let nota1 = parseFloat(prompt("Digite a nota da 1ª avaliação:"));
let nota2 = parseFloat(prompt("Digite a nota da 2ª avaliação:"));

let media = (nota1 + nota2) / 2;

const MEDIA_MINIMA = 7;

let notaRecuperacao = "Não realizou";
let situacao = "";

if (media >= MEDIA_MINIMA) {
    situacao = "APROVADO";
} 
else if (media >= 5 && media < MEDIA_MINIMA) {
    situacao = "RECUPERAÇÃO";
    
    notaRecuperacao = parseFloat(prompt("Aluno em Recuperação. Digite a nota da recuperação:"));
    
    if (notaRecuperacao < 5) {
        situacao = "REPROVADO";
    } else {
        situacao = "APROVADO";
    }
} 
else {
    situacao = "REPROVADO";
}

console.log("=== BOLETIM ACADÊMICO ===");
console.log(`Nome do Aluno: ${nomeAluno}`);
console.log(`Nota 1: ${nota1}`);
console.log(`Nota 2: ${nota2}`);
console.log(`Média Semestral: ${media.toFixed(2)}`);
console.log(`Nota de Recuperação: ${notaRecuperacao}`);
console.log(`Situação do Aluno: ${situacao}`);
