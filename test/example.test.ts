import { afterAll, beforeAll, expect, test , describe } from 'vitest'
import { app } from '../app.js'
import superTest from 'supertest'
import { beforeEach } from 'node:test'
import { execSync } from 'node:child_process'





describe('transacao de rotas' , () =>{

    beforeAll( async () => {
        await app.ready()
    })

    afterAll(async () =>{
        await app.close()
    })

    beforeEach(() => {
        execSync('npm run knex migrate:rollback -all')
        execSync('npm run knex migrate:latest')

    })




    test('usuario consegue criar transacao' , async () =>{
         await superTest(app.server).post('/transacoes').send({
            titulo:'teste de rota',
            amount: 2000
        }).expect(201)

    })


    test('usuario consegue listar as transacoes' , async () => {

        const CreateResponse = await superTest(app.server).post('/transacoes').send({
            titulo:'teste de rota',
            amount: 2000
        })

        


        const cookies = CreateResponse.get('Set-Cookie')

        if(!cookies){
            throw new Error('cookies nao forma definidos')
        }



        const ListarTransacao = await superTest(app.server).get('/transacoes').set('Cookie', cookies).expect(200)

        expect(ListarTransacao.body.tables).toEqual([
            expect.objectContaining({
            titulo:'teste de rota',
            amount: 2000
            })
        ])






    })



})
