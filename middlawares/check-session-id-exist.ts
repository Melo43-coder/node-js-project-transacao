import type { FastifyReply, FastifyRequest } from "fastify"


export async function checksessionId( req: FastifyRequest ,reply:FastifyReply ){
    const sessionid = req.cookies.sessionid

    if(!sessionid){
        return reply.status(401).send({
            error:'Nao autorizado',
            
        })
    }
   

}