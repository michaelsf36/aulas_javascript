import readline from "readline-sync"



let somaPositivos = 0;

while (true) {

  let numero = readline.questionInt("Digite um numero: ");

  if (numero === 0) {
    break;
  }

  if (numero > 0) {
    somaPositivos += numero;
  }
}

console.log(`a soma dos numeros positivos e: ${somaPositivos}`);
