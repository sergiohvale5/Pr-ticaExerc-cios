import { controllerConsultarDadosAlunos } from "../controller/controller_consultar_dados_alunos";

export async function listarAlunos(){
    try{
        const dadosAlunos = await controllerConsultarDadosAlunos();

        if(dadosAlunos === "Nehum aluno(a) foi cadastrado(a)"){
            console.log(dadosAlunos);
            return;
        }

        if (Array.isArray(dadosAlunos)) {

            const alunos = dadosAlunos.map((aluno) => {

                const nota1 = Number(aluno.nota_1);
                const nota2 = Number(aluno.nota_2);

                if (
                    !Number.isFinite(nota1) ||
                    !Number.isFinite(nota2) ||
                    nota1 < 0 || nota1 > 10 ||
                    nota2 < 0 || nota2 > 10
                ) {
                    return {
                        Aluno: aluno.nome,
                        Média: "Notas inválidas",
                        Situação: "Notas inválidas"
                    };
                }

                const media = (nota1 + nota2) / 2;

                let situacao: string;

                if (media >= 7) {
                    situacao = "Aprovado";
                } else if (media >= 5) {
                    situacao = "Recuperação";
                } else {
                    situacao = "Reprovado";
                }

                return {
                    Aluno: aluno.nome,
                    "Nota 1": nota1,
                    "Nota 2": nota2,
                    Média: media,
                    Situação: situacao
                };
            });

            console.table(alunos);

            return;
        }
    }catch(err){
        console.error("Erro ao listar alunos cadastrados");
    }
}