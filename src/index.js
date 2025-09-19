const readline = require("readline-sync");
const { listarAlunos, adicionarAluno, atualizarEstudante, deletarEstudante } = require("./estudantes");
let opcao;
do {
  console.log("\n=== MENU DO SISTEMA DE ESTUDANTES ===");
  console.log("1 - Listar estudantes");
  console.log("2 - Adicionar estudante");
  console.log("3 - Atualizar estudante");
  console.log("4 - Remover estudante");
  console.log("0 - Sair");
  opcao = readline.questionInt("Escolha uma opção: ");
  switch (opcao) {
    case 1:
      listarAlunos();
      break;
    case 2:
      adicionarAluno();
      break;
    case 3:
      atualizarEstudante();
      break;
    case 4:
      deletarEstudante();
      break;
    case 0:
      console.log("Encerrando o sistema...");
      break;
    default:
      console.log("Opção inválida!");
  }
} while (opcao !== 0);