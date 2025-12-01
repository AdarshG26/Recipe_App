const express = require('express')
const { register, login, profile } = require('../controllers/userController')
const AuthMiddleWare = require('../middlewares/auth')

const router = express.Router()

// User register
router.post('/register', register)

// User login
router.post('/login', login)

// profile
router.get('/user', AuthMiddleWare, profile)

module.exports = router
