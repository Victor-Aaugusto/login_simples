let users = require("../model/users")

module.exports ={
    users: (req, res) =>{
        
        const users_security = users.map(user =>{
            return {nome: user.nome, email: user.email, role: user.role}
        })

        res.status(200).json(users_security)
    },
    createAdmin: (req, res) => {
        const { email } = req.body 

        if(!email){
            return res.status(400).json({message: 'Usário inválido!'})
        }

        const user = users.findIndex(user => user.email === email)

        if(user === -1){
            return res.status(400).json({message: 'Usário não localizado!'})
        }

        users[user].role = 'admin'

        const list_users = users.map(user => {
            return {nome: user.nome, email: user.email}
        })

        res.status(201).json(list_users)
    },
    deleteUser: (req, res) => {
        const {email} = req.params

        if(!email){
            return res.status(400).json({message: 'Usário inválido!'})
        }

        const user = users.find(user => user.email === email)

        if(!user){
            return res.status(400).json({message: 'Usário não localizado!'})
        }

        users = users.filter(user => user.email !== email)

        res.status(200).json({message: 'Usuário excluido com sucesso!'})
    }
}