import { repositoriesConsultarDadosAlunos } from "../repositories/repositories_consultar_dados_alunos";

export async function serviceConsultarDadosAlunos(){
    try{
        const retornoQueryConsulta = await repositoriesConsultarDadosAlunos();

        if(retornoQueryConsulta.length === 0){
            return {
                message: "Nehum aluno(a) foi cadastrado(a)"
            }
        }

        return retornoQueryConsulta;
    }catch(err){
        throw err
    }
}