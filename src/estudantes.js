const readline = require("readline-sync");
let estudantes = require("./data");

// Função para calcular média
function calcularMedia(notas) {
  let soma = notas.reduce((a, b) => a + b, 0);
  return soma / notas.length;
}

// Funções CRUD
function listarAlunos() {
  console.log("Lista de Estudantes ");
  if (estudantes.length === 0) {
    console.log("Nenhum estudante cadastrado.");
  } else {
    estudantes.forEach((estudante, i) => {
      let media = calcularMedia(estudante.notas).toFixed(2);
      console.log(`${i} - Nome: ${estudante.nome} | Idade: ${estudante.idade} | Média: ${media}`);
    });
  }
}

function adicionarAluno() {
  let nome = readline.question("Nome do aluno: ");
  let idade = readline.questionInt("Idade do aluno: ");
  let notas = [];
  let qtdNotas = readline.questionInt("Quantas notas deseja adicionar? ");
  for (let i = 0; i < qtdNotas; i++) {
    notas.push(readline.questionFloat(`Nota ${i + 1}: `));
  }
  estudantes.push({ nome, idade, notas });
  console.log("Aluno cadastrado com sucesso!");
}

function atualizarEstudante() {
  let indice = readline.questionInt("Digite o índice do estudante que deseja atualizar: ");
  if (indice >= 0 && indice < estudantes.length) {
    let novoNome = readline.question("Novo nome: ");
    let novaIdade = readline.questionInt("Nova idade: ");
    let novasNotas = [];
    let qtdNotas = readline.questionInt("Quantas notas deseja adicionar? ");
    for (let i = 0; i < qtdNotas; i++) {
      novasNotas.push(readline.questionFloat(`Nota ${i + 1}: `));
    }
    estudantes[indice].nome = novoNome;
    estudantes[indice].idade = novaIdade;
    estudantes[indice].notas = novasNotas;
    console.log("Estudante atualizado com sucesso!");
  } else {
    console.log("Índice inválido!");
  }
}

function deletarEstudante() {
  let indice = readline.questionInt("Digite o índice do estudante que deseja deletar: ");
  if (indice >= 0 && indice < estudantes.length) {
    estudantes.splice(indice, 1);
    console.log("Estudante deletado com sucesso!");
  } else {
    console.log("Índice inválido!");
  }
}

// Exporta as funções
module.exports = {
  listarAlunos,
  adicionarAluno,
  atualizarEstudante,
  deletarEstudante
};