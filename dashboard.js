const users = require("../model/users")

module.exports ={
    dashboard: (req, res) => {
        const users_auth = req.authenticated.nome
        res.status(200).json({message: `Bem vindo ${users_auth}`})
    },
    visitante: (req, res) =>{
        res.json({message: 'Bem vindo visitante. Faça o login!'})
    }
}