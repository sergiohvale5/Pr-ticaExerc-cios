import { serviceConsultarDadosAlunos } from "../service/service_consultar_dados_alunos";
import { logger } from "../config/winston";

export async function controllerConsultarDadosAlunos(){
    try{
        const retorno = await serviceConsultarDadosAlunos();

        if ("message" in retorno){
            if(retorno.message === "Nehum aluno(a) foi cadastrado(a)"){
                return retorno.message;
            }
        }

        return retorno;
    }catch(err){
        logger.error("Erro de servidor ao listar alunos cadastrados", 
            {
                error: err
            }
        );

        throw err;
    }
}