import readline from "readline";
import { cadastrarAlunos } from "./cadastrarAlunos";
import { listarAlunos } from "./listarAlunos";
import { estatisticasGerais } from "./estatisticasGerais";

const rl = readline.createInterface(
    {
        input: process.stdin,
        output: process.stdout
    }
);

console.log(
    "Sistema de gerenciamento de alunos \n",
    "1 - Cadastrar alunos \n",
    "2 - Listar Alunos \n",
    "3 - Estatísticas da turma \n",
    "4 - Encerrar programa \n"
);

function SelecionarOpcaoDeMenu(){
    rl.question("Informe a opção do menu: ", (opcao: string) => {
        switch(true){
            case opcao === "1":
                cadastrarAlunos();
                return;
            case opcao === "2":
                listarAlunos();
                return;
            case opcao === "3":
                estatisticasGerais();
                return;
            case opcao === "4":
                rl.close();
                return;
            default:
                console.log("Opção não encontrada! Por favor, informe novamente a opção desejada!");
                SelecionarOpcaoDeMenu();
                return;
        }
    })
}

SelecionarOpcaoDeMenu();