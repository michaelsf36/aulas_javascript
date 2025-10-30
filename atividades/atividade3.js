import readline from 'readline-sync'

let salarioBruto = 2000;
let adicionalNoturno = 500;
let horasExtras = 100;
let descontos = 200;

let salarioLiquido = salarioBruto + adicionalNoturno + horasExtras - descontos;

console.log("Salário Bruto:", salarioBruto);
console.log("Adicional Noturno:", adicionalNoturno);
console.log("Horas Extras:", horasExtras);
console.log("Descontos:", descontos);
console.log("Salário Líquido:", salarioLiquido.toFixed(2));