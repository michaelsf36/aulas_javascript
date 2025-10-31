import readlineSync from 'readline-sync';

let nome = readlineSync.question("Digite o nome do colaborador:");
let codigo = readlineSync.questionFloat("Digite o codigo do cargo (1 a 6):");
let salario = readlineSync.questionFloat("Digite o salario atual:");


let cargo;
let reajuste = 0;


switch (codigo) {
    case 1:
        cargo = "Gerente";
        reajuste = 0.10;
        break;
    case 2:
        cargo = "Vendedor";
        reajuste = 0.07;
        break;
    case 3:
        cargo = "Supervisor";
        reajuste = 0.09;
        break;
    case 4:
        cargo = "Motorista";
        reajuste = 0.06;
        break;
    case 5:
        cargo = "Estoquista";
        reajuste = 0.05;
        break;
    case 6:
        cargo = "Técnico de TI";
        reajuste = 0.08;
        break;
    default:
        ("Código inválido!");
    
}


let novoSalario = salario + (salario * reajuste);

console.log(" ----Dados do Colaborador ----");
console.log("Nome: " + nome);
console.log("Cargo: " + cargo);
console.log("Novo Salário: R$ " + novoSalario.toFixed(2));


(
    "Nome: " + nome +
    "\nCargo: " + cargo +
    "\nNovo Salário: R$ " + novoSalario.toFixed(2)
);