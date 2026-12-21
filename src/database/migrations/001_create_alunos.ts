import { pool } from "../connection";
import { logger } from "../../config/winston";

async function criaTabelaAlunos(): Promise<void>{
    try{
        await pool.query(
            `CREATE TABLE IF NOT EXISTS alunos(
                id SERIAL PRIMARY KEY,
                nome VARCHAR(100) NOT NULL,
                nota_1 DECIMAL NOT NULL,
                nota_2 DECIMAL NOT NULL
            )`
        );

        logger.info("Tabela alunos criada ou já existente no banco de dados");
    }catch(err){
        logger.error("Erro criar tabela alunos no banco de dados", 
            {
                error: err
            }
        );

        throw err;
    }
}

criaTabelaAlunos();