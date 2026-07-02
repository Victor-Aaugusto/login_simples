const express = require('express')
const dashboard = require('../controler/dashboard')
const middleWare = require('../middleware/middleware_auth')

const dash_rota = express.Router()

dash_rota.get('/dashboard', middleWare.middleWare_Auth, dashboard.dashboard)
dash_rota.get('/visitante', dashboard.visitante)

module.exports = dash_rota