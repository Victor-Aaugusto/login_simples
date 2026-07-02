const users = require("../model/users")
const jwt = require('jsonwebtoken')

const secret_key = '123456789'

module.exports = {
    // GET retorna home
    index: (req, res) =>{
        res.json({message: 'Bem vindo!'})
    },
    // POST cadastra usuario
    registro: (req, res) => {
        const {nome, email, password} = req.body

        if(!nome || !email || !password){
           return res.status(400).json({message: 'Dados inválidos!'})
        }

        if(typeof nome !== 'string' || typeof email !== 'string' || password.length <= 3){
           return res.status(400).json({message: 'Formato de dados inválidos'})
        }

        const user = users.find(user => user.email === email)

        if(user){
            return res.status(400).json({message: 'Email já existe!'})
        }

        const newUser = {nome, email, password, role: 'standard'}

        users.push(newUser)

        res.status(201).json(users)
    },
    // POST faz login
    login: (req, res) =>{
        const {email, password} = req.body

        const user = users.find(user => user.email === email)

        if(!user){
            return res.status(404).json({message: 'Usuário não localizado!'})
        }

        if(user.password !== password){
            return res.status(401).json({message: 'Usuário ou senha inválidos!'})
        }

        const payload = user.email

        const token = jwt.sign({email: payload}, secret_key, {expiresIn: '1h'})

        res.status(200).json({user: user, token: token})
    }
}