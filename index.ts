import { app } from "./app.js"

try{
    app.listen({
        port:8080
    })
}catch(err){
    console.log(err)

}




