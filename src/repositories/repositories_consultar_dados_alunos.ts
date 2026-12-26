import { pool } from "../database/connection";

export async function repositoriesConsultarDadosAlunos(){
    try{
        const queryDadosAlunos = await pool.query(
            `
            SELECT * FROM alunos;
            `
        );

        return queryDadosAlunos.rows
    } catch(err){
        throw err;
    }
}