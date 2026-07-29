// const frutas = [
//     "Maçã",
//     "Banana",
//     "Laranja",
//     "Uva",
//     "Abacaxi",
//     "Melancia",
//     "Kiwi",
//     "Pera"
// ];

// // Adicione "Morango" entre "Banana" e "Laranja"
// let fruta = "Morango"
// frutas.splice(2,1)
// console.log(frutas);

// const funcionarios = [
//   {
//     id: 1,
//     nome: "João",
//     idade: 28,
//     cargo: "Desenvolvedor",
//     salario: 6500,
//     departamento: "TI",
//     ativo: true
//   },
//   {
//     id: 2,
//     nome: "Maria",
//     idade: 35,
//     cargo: "Analista",
//     salario: 4800,
//     departamento: "Financeiro",
//     ativo: true
//   },
//   {
//     id: 3,
//     nome: "Pedro",
//     idade: 41,
//     cargo: "Gerente",
//     salario: 9800,
//     departamento: "RH",
//     ativo: false
//   },
//   {
//     id: 4,
//     nome: "Ana",
//     idade: 24,
//     cargo: "Estagiária",
//     salario: 1800,
//     departamento: "TI",
//     ativo: true
//   },
//   {
//     id: 5,
//     nome: "Carlos",
//     idade: 30,
//     cargo: "Desenvolvedor",
//     salario: 7200,
//     departamento: "TI",
//     ativo: true
//   },
//   {
//     id: 6,
//     nome: "Fernanda",
//     idade: 29,
//     cargo: "Designer",
//     salario: 4200,
//     departamento: "Marketing",
//     ativo: true
//   },
//   {
//     id: 7,
//     nome: "Lucas",
//     idade: 38,
//     cargo: "Coordenador",
//     salario: 8300,
//     departamento: "Juridico",
//     ativo: false
//   },
//   {
//     id: 8,
//     nome: "Juliana",
//     idade: 27,
//     cargo: "Analista",
//     salario: 5100,
//     departamento: "Financeiro",
//     ativo: true
//   },
//   {
//     id: 9,
//     nome: "Ricardo",
//     idade: 45,
//     cargo: "Diretor",
//     salario: 15000,
//     departamento: "Administrativo",
//     ativo: true
//   },
//   {
//     id: 10,
//     nome: "Beatriz",
//     idade: 32,
//     cargo: "Desenvolvedora",
//     salario: 7600,
//     departamento: "TI",
//     ativo: false
//   }
// ];
// let funcionario ={
//     id: 11,
//     nome: "Frank",
//     idade: 24,
//     cargo: "Rei dos cabos",
//     salario: "Está entre 2% da população brasileiro",
//     departamento: "Cabeamento",
//     ativo: true
// }

// //Adicionando elementos (index,quantidadeRemoção, elementosAdicionado)
// funcionarios.splice(7,0,funcionario)

// //Removendo elemntos (index, quantidadeRemoção)
// funcionarios.splice(7,1)
// console.log(funcionarios);

// function saudacao(nome) {
//     console.log(`Bem vindo, ${nome}`);

// }
// //Passando direto na execução da função
// saudacao("Frankzin do lol")
// saudacao("Julia")
// saudacao("Dani")

// //Criando uma variável e passando ela como parâmetro
// let nome = "maria"
// saudacao(nome)

// function somatorioCarrinho(valor1,valor2) {
//     let somatorio = valor1 + valor2
//     console.log(`Somatorio: ${somatorio}`);
    
// }

// somatorioCarrinho(1000,400)
// somatorioCarrinho(2000,500)

// const produtos = [
//   {
//     id: 1,
//     nome: "Notebook Dell Inspiron 15",
//     categoria: "Informática",
//     preco: 4299.9,
//     estoque: 12,
//     marca: "Dell",
//     sku: "DEL-INS15-001",
//     ativo: true,
//   },
//   {
//     id: 2,
//     nome: "Mouse Logitech MX Master 3S",
//     categoria: "Periféricos",
//     preco: 549.9,
//     estoque: 35,
//     marca: "Logitech",
//     sku: "LOG-MX3S-002",
//     ativo: true,
//   },
//   {
//     id: 3,
//     nome: "Teclado Mecânico Redragon Kumara",
//     categoria: "Periféricos",
//     preco: 249.9,
//     estoque: 18,
//     marca: "Redragon",
//     sku: "RED-KUM-003",
//     ativo: true,
//   },
//   {
//     id: 4,
//     nome: 'Monitor LG UltraWide 29"',
//     categoria: "Monitores",
//     preco: 1399.9,
//     estoque: 7,
//     marca: "LG",
//     sku: "LG-UW29-004",
//     ativo: true,
//   },
//   {
//     id: 5,
//     nome: "Headset HyperX Cloud II",
//     categoria: "Áudio",
//     preco: 429.9,
//     estoque: 22,
//     marca: "HyperX",
//     sku: "HX-CLD2-005",
//     ativo: false,
//   },
// ];

// function somatorioCarrinho(produtos) {
//     let soma = 0
//     produtos.map((produto) => {
//         soma = soma + produto.preco

//     })
//     console.log(soma.toFixed(2));
// }

// somatorioCarrinho(produtos)

// // Crie uma função chamada concatenar que recebe dois parâmetros, sendo um string e um número, e retorna uma string com a concatenação desses dois parâmetros.

// function concatenar(palavra,valor) {
//     console.log(`A ${palavra} irá ocorrer no dia ${valor}`)
// }

// concatenar ("confratenização",15)

// - Crie uma função chamada contaBancaria que simula uma conta bancária.Ela deve aceitar treixx parâmetro: o saldo inicial da conta e uma ação ('depositar' ou 'sacar') e o valor a ser depositado ou retirado. A função deve retornar o novo saldo da conta após a ação.

// function contaBancaria(saldoInicial, acao, valorOperacional) {
//     if (acao === "depositar") {
//         let saldoFinal = saldoInicial + valorOperacional
//         console.log(saldoFinal)
//         return saldoFinal
//     }

//     let saldoFinal = saldoInicial - valorOperacional
//     console.log(saldoFinal);
// }

// contaBancaria(1000,"depositar",100)
//


function saudacao("Olá mundo") {
    console.log()
}