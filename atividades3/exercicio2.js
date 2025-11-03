import readline from "readline-sync";

let menos21 = 0;
let mais50 = 0;

while (true) {
  let idade = readline.questionInt("Digite a idade:");

  if (idade < 0) {
    break; 
  }

  if (idade < 21) {
    menos21++;
  } else if (idade > 50) {
    mais50++;
  }
}

console.log(`Total de pessoas com menos de 21 anos: ${menos21}`);
console.log(`Total de pessoas com mais de 50 anos: ${mais50}`);