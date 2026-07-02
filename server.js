const express = require ('express')
const { auth_route } = require('./rotas/rotas-auth')
const dashboard = require('./rotas/dash_rotas')
const admin_rota = require('./rotas/admin_rotas')


const app = express()


app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(auth_route)
app.use(dashboard)
app.use(admin_rota)

const porta = 3000

app.listen(porta, () =>{
    console.log('Servidor iniciado!')
})