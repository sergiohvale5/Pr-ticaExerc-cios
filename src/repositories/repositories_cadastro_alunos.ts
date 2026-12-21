import { pool } from "../database/connection";

export async function repositoriesCadastroAlunos(nome: string, nota_1: number, nota_2: number){
    try{
        const queryCadastroAlunos = await pool.query(
            `
            INSERT INTO alunos(nome, nota_1, nota_2)
            VALUES($1, $2, $3) 
            RETURNING nome, nota_1, nota_2;
            `, [
                nome,
                nota_1,
                nota_2
            ]
        );

        return queryCadastroAlunos.rows[0];
    }catch(err){
        throw err;
    }
}