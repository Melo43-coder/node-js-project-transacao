import  setupknex  from "knex";
import type {Knex} from "knex"
import 'dotenv/config'
import { env } from "../env/zod.js";



 export const config: Knex.Config = {
    client: "sqlite",
    connection: {
        filename: env.DATABASE_URL,
    },
    useNullAsDefault: true,
    migrations:{
        extension: 'ts',
        directory: './database/migrations'
    }
}

export const knex = setupknex(config)