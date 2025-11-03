import readline from "readline-sync"

let n1 = readline.questionInt("Digite um numero:");
let n2 = readline.questionInt("Digite outro numero:");

if (n1>n2){
    console.log("intervalo invalido! ");
}else{
    console.log(`numeros multiplos de 3 e 5 entre ${n1} e ${n2}`)
} for (let i = n1; i <= n2; i++) {

        if (i % 3 === 0 && i % 5 === 0); {
            console.log(i);
        }
    }
