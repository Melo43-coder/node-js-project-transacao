import { Knex } from 'knex'

declare module 'knex/types/tables' {
    export interface Tables{
        transacoes: {
            id: string
            titulo: string
            amount: number
            session_id?: string
        }
    }
}
