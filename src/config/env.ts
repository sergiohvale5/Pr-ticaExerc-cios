import dotenv from "dotenv";
import { logger } from "./winston";

dotenv.config();

if(!process.env.HOST){
    logger.warn("Variável de ambiente Host é obrihatória");
    throw new Error("Variável de ambiente Host é obrihatória")
}

if(!process.env.PORT){
    logger.warn("Variável de ambiente PORT é obrihatória");
    throw new Error("Variável de ambiente PORT é obrihatória")
}

if(!process.env.USER){
    logger.warn("Variável de ambiente USER é obrihatória");
    throw new Error("Variável de ambiente USER é obrihatória")
}

if(!process.env.PASSWORD){
    logger.warn("Variável de ambiente PASSWORD é obrihatória");
    throw new Error("Variável de ambiente PASSWORD é obrihatória")
}

if(!process.env.DATABASE){
    logger.warn("Variável de ambiente DATABASE é obrihatória");
    throw new Error("Variável de ambiente DATABASE é obrihatória")
}

export const env = {
    //Pool
    host: process.env.HOST,
    port: process.env.PORT,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE
}