import readline from 'readline-sync'

let A = readline.questionInt("Digite o numero A: ");
let B = readline.questionInt("Digite o numero B: ");
let C = readline.questionInt("Digite o numero C: ");


let soma = A + B;


if (soma > C) {
  console.log("A soma de A + B é MAIOR que C.");
} else if (soma < C) {
  console.log("A soma de A + B é MENOR que C.");
} else {
  console.log("A soma de A + B é IGUAL a C.");
}