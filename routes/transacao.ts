import type { FastifyInstance } from "fastify"
import {knex} from "../database/knex.js"
import { z } from 'zod'
import { randomUUID } from "node:crypto"
import { checksessionId } from "../middlawares/check-session-id-exist.js"


// Cookies formas para gente mater o contexto entre requisições
// 

export async function transacaoRotas(app: FastifyInstance){


  //Primeira Transacao 
app.post('/' ,  async (req, reply) => {

   const schemaBody = z.object({
    titulo: z.string(),
    amount: z.number(),
   })


   let sessionid = req.cookies.sessionid

   if(!sessionid){
    sessionid = randomUUID()
    reply.cookie('sessionid', sessionid, {
      path: '/',
      maxAge: 1000 * 60 * 60
    })
   }


   const body = schemaBody.parse(req.body)

   await knex('transacoes').insert({
    id: crypto.randomUUID(),
    titulo : body.titulo,
    amount : body.amount,
    session_id : sessionid
  })


return reply.status(201).send()

})


 app.get('/', { preHandler: [ checksessionId]
 } , async function (req , rep) {



  const sessionid = req.cookies.sessionid

    const tables  = await knex('transacoes')
    .where('session_id' , sessionid)
    .select('*')


    return {
      tables,
    }
  })


  app.get('/:id', {preHandler: [
    checksessionId
  ]} , async (request) => {
    
    const getTransectionParamsSchema = z.object({
      id: z.string().uuid()
    })

    const parms =  getTransectionParamsSchema.parse(request.params)

    const table = await knex('transacoes').where('id' , parms.id).first()
    
    return {
      table
    }
  })


  app.get('/summary',{preHandler: [
    checksessionId
  ]} , async () =>{

    const somar = await knex('transacoes').sum('amount' , {as : ' quantidade '}).first()


    return{
      somar,
    }
  })

  app.delete('/:id' , async (req , reply) => {

    const deletId = z.object({
      id: z.string().uuid()
    })

    const param = deletId.parse(req.params)

    const excluir = await knex('transacoes').where('id' , param.id).delete()


    return{
      excluir
    }
  })


  app.patch('/:id', {preHandler: [checksessionId]} , async (request , replay) =>{

    const idSchema = z.object({
      id: z.string().uuid()
    })


    
    const {id} = idSchema.parse(request.params)

    const BodySchemaParms = z.object({
      titulo: z.string()
    })

    const params = BodySchemaParms.parse(request.body)

    await knex('transacoes').where('id' , id).update(params)

    return replay.status(201).send()


  })


}