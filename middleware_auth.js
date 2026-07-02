const jwt = require('jsonwebtoken')
const users = require('../model/users')

const secret_key = '123456789'

const middleWare_Auth = (req, res, next) => {
    const dataToken = req.headers.authorization

    if(!dataToken){
        return res.status(401).json({message: 'Token inválido'})
    }

    const token = dataToken.split(' ')[1]
    
    try {
        const decodedToken = jwt.verify(token, secret_key)

        if(!decodedToken){
            return res.status(401).json({message: 'Faça login!'})
        }

        const user = users.find(user => decodedToken.email === user.email)

        req.authenticated = user

        next()

    } catch (error) {
        console.log(error.message)
        return res.status(401).json({message: 'Faça login!'})
    }
}

const isAdmin = (req, res, next) => {
    const user = req.authenticated.role
    
    if(user !== 'admin'){
        return res.status(401).json({message: 'Usuário não autenticado!'})
    }

    next()
}

module.exports = 
{middleWare_Auth,
isAdmin
}