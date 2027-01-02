import { repositoriesCadastroAlunos } from "../repositories/repositories_cadastro_alunos";

export async function serviceCadastroAlunos(nome: string, nota_1: string, nota_2: string){
    try{

        const regexNome = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/;

        switch(true){
            case nome.length === 0 || typeof nome !== "string" || !regexNome.test(nome.trim()):
                return {
                    message: "Nome do aluno inválido"
                }
            case !Number.isFinite(nota_1) || Number(nota_1) < 0 || Number(nota_2) > 10:
                return {
                    message: "Primeira nota do aluno inválido"
                };
            case !Number.isFinite(nota_2) || Number(nota_2) < 0 || Number(nota_2) > 10:
                return {
                    message: "Segunda nota do aluno inválido"
                }
        }

        const respotaQueryAlunos = await repositoriesCadastroAlunos(
            nome,
            Number(nota_1),
            Number(nota_2)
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