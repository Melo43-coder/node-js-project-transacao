import fastify from "fastify";
import { transacaoRotas } from "./routes/transacao.js";
import cookie from "@fastify/cookie"


export const app = fastify({
    logger: true
})


app.register(cookie)
app.addHook('preHandler' , async (request , replay) =>{
console.log(`[${request.method}] ${request.url}`)})

app.register(transacaoRotas, {
    prefix: 'transacoes'
})

