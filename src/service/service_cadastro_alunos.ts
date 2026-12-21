import { repositoriesCadastroAlunos } from "../repositories/repositories_cadastro_alunos";

export async function serviceCadastroAlunos(nome: string, nota_1: string, nota_2: string){
    try{
        const nota_aluno_1 = Number(nota_1);

        const nota_aluno_2 = Number(nota_2);

        switch(true){
            case !nome || typeof nome !== "string":
                return {
                    message: "Nome do aluno inválido"
                }
            case !nota_aluno_1 || typeof nota_aluno_1 !== "number":
                return {
                    message: "Primeira nota do aluno inválido"
                };
            case !nota_aluno_2 || typeof nota_aluno_2 !== "number":
                return {
                    message: "Segunda nota do aluno inválido"
                }
        }

        const respotaQueryAlunos = await repositoriesCadastroAlunos(
            nome,
            nota_aluno_1,
            nota_aluno_2
        );

        if(respotaQueryAlunos.length === 0){
            return {
                message: "Nenhum aluno foi cadastrado"
            }
        }

        return respotaQueryAlunos
    }catch(err: any){
        throw err
    }
}