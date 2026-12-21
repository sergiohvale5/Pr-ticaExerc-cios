import { logger } from "../config/winston";
import { serviceCadastroAlunos } from "../service/service_cadastro_alunos";

export async function controllerCadastroAlunos(nome: string, nota_1: string, nota_2: string) {
    try{
        const retorno = await serviceCadastroAlunos(
            nome,
            nota_1,
            nota_2
        );

        return retorno;
    }catch(err){
        logger.error("Erro ao cadastrar o aluno no banco de dados", 
            {
                error: err
            }
        );

        throw err;
    }
}