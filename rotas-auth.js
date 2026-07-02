const express = require('express')
const controler_auth = require('../controler/base')

const auth_route = express.Router()

auth_route.get('/', controler_auth.index)

auth_route.post('/registro', controler_auth.registro)

auth_route.post('/login', controler_auth.login)



module.exports = {
    auth_route
}