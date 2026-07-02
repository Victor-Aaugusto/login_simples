const express = require('express')
const middleWare = require('../middleware/middleware_auth')
const admin = require('../controler/admin')

const admin_rota = express.Router()

admin_rota.get('/users', middleWare.middleWare_Auth, middleWare.isAdmin, admin.users)
admin_rota.patch('/users/admin', middleWare.middleWare_Auth, middleWare.isAdmin, admin.createAdmin)

admin_rota.delete('/users/delete/:email', middleWare.middleWare_Auth, middleWare.isAdmin, admin.deleteUser)

module.exports = admin_rota