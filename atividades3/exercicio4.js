import readline from "readline-sync";

const numeros = [2,5,1,3,4,9,7,8,10,6];

const numerobuscar = readline.questionInt("Digite o numero que deseja buscar: ");

const posicao = numeros.indexOf(numerobuscar); 

if (posicao !== -1) {
  console.log(`O numero ${numerobuscar} esta na posiçao ${posicao} do vetor.`);
} else {
  console.log("nao foi encontrado!");
}