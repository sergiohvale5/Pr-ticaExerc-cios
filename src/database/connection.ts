import pg from "pg";
import { env } from "../config/env";

const {
    Pool
} = pg;

export const pool = new Pool(
    {
        host: env.host,
        port: Number(env.port),
        user: env.user,
        password: env.password,
        database: env.database
    }
)