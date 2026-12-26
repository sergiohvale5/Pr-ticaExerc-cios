import { serviceConsultarDadosAlunos } from "../service/service_consultar_dados_alunos";
import { logger } from "../config/winston";

export async function controllerConsultarDadosAlunos(){
    try{
        const retorno = await serviceConsultarDadosAlunos();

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