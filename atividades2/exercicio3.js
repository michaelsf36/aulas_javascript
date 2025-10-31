import readlineSync from 'readline-sync';

const produtos = {
    1: { nome: "Cachorro Quente", preco: 10.00 },
    2: { nome: "X-Salada", preco: 15.00 },
    3: { nome: "X-Bacon", preco: 18.00 },
    4: { nome: "Bauru", preco: 12.00 },
    5: { nome: "Refrigerante", preco: 8.00 },
    6: { nome: "Suco de laranja", preco: 13.00 }
};

const codigo = readlineSync.questionInt("Digite o codigo do item (1 a 6): ");

if (!produtos[codigo]) {
    console.log("Código inválido!");
} else {
    const quantidade = readlineSync.questionInt("Digite a quantidade comprada: ");
    const produto = produtos[codigo];
    const total = produto.preco * quantidade; 

    console.log(`Produto comprado: ${produto.nome}`);
    console.log(`Quantidade: ${quantidade}`);
    console.log(`Valor total: R$ ${total.toFixed(2)}`);
}