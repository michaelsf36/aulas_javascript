import readline from 'readline-sync'


let numero = readline.questionInt("Digite um numero inteiro: ");


if (numero % 2 === 0) {
  console.log("O numero é PAR.");
} else {
  console.log("O numero é ÍMPAR.");
}


if (numero > 0) {
  console.log("O numero é POSITIVO");
} else if (numero < 0) {
  console.log("O numero é NEGATIVO");
} else {
 console.log("O numero é ZERO ");
}