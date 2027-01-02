import { controllerConsultarDadosAlunos } from "../controller/controller_consultar_dados_alunos";

export async function estatisticasGerais() {
    try {
        const dadosAlunos = await controllerConsultarDadosAlunos();

        if(dadosAlunos === "Nehum aluno(a) foi cadastrado(a)"){
            console.log("Não há estatísticas, pois nenhum aluno(a) foi cadastrado(a)");
            return;
        }

        if(Array.isArray(dadosAlunos)){
            const totalAlunos = dadosAlunos.length

            const alunosAprovados = dadosAlunos.filter((dados) => {
                return ((Number(dados.nota_1) + Number(dados.nota_2)) / 2) >= 7
            });

            const alunosRecuperacao = dadosAlunos.filter((dados) => {
                const media = (Number(dados.nota_1) + Number(dados.nota_2)) / 2;

                return media >= 5 && media <= 6.99;
            });
            const alunosReprovados = dadosAlunos.filter((dados) => {
                return ((Number(dados.nota_1) + Number(dados.nota_2)) / 2) < 5
            });

            const mediaGeral = dadosAlunos.reduce((acc, notas) => {
                const mediaIndividual = (notas.nota_1 + notas.nota_2) / 2;

                return acc + mediaIndividual;
            }, 0) / totalAlunos;

            const maiorMedia = dadosAlunos.map((dados) => {
                return Number(dados.nota_1 + dados.nota_2) / 2
            }).sort((a, b) => b - a);

            const menorMedia = dadosAlunos.map((dados) => {
                return Number(dados.nota_1 + dados.nota_2) / 2
            }).sort((a, b) => a - b);

            const estatísticas = {
                "Total alunos": totalAlunos,
                "Alunos aprovados": alunosAprovados.length,
                "Alunos em recuperação": alunosRecuperacao.length,
                "Alunos reprovados": alunosReprovados.length,
                "Média geral da turma": Number(mediaGeral.toFixed(2)),
                "Maior média": maiorMedia[0],
                "Menor média": menorMedia[0]
            }

            console.table(estatísticas);

            return;
        }
    } catch (err) {
        console.error("Erro ao consultar estatísticas gerais da turma", err);
    }
}