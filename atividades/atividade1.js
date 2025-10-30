import readline from 'readline-sync'

let salario = 10000
let abono = 1000

readline.questionInt("Digite seu salario:");

console.log(salario);

readline.questionInt("Digite seu abono:");

console.log(abono);

let resul = salario + abono;

console.log(`Seu novo salário é: ${resul}`);

