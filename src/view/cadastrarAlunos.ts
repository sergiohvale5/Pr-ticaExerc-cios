import readline from "readline";
import { controllerCadastroAlunos } from "../controller/controller_cadastro_alunos";

const rl = readline.createInterface(
    {
        input: process.stdin,
        output: process.stdout
    }
);

export function cadastrarAlunos(){
    rl.question("Nome do aluno: ", (nome: string) => {
        rl.question("Primeira nota do aluno: ", (nota_1: string) => {
            rl.question("Segunda nota do aluno: ", async (nota_2: string) => {
                try{
                    const resposta = await controllerCadastroAlunos(
                        nome,
                        nota_1,
                        nota_2
                    );

                    switch(true){
                        case resposta.message === "Nome do aluno inválido":
                            console.log("Erro no cadastro! Nome do aluno inválido");
                            return;
                        case resposta.message === "Primeira nota do aluno inválido":
                            console.log("Erro no cadastro! Primeira nota do aluno inválida");
                            return;
                        case resposta.message === "Segunda nota do aluno inválido":
                            console.log("Erro no cadastro! Segunda nota do aluno inválida");
                            return;
                        case resposta.message === "Nenhum aluno foi cadastrado":
                            console.log("Nenhum aluno foi cadastrado");
                            return;
                    }

                    console.log("Aluno cadastrado");
                }catch(err){
                    console.error("Erro ao cadastrar o aluno");
                }finally{
                    rl.close();
                }
            })
        })
    })
}