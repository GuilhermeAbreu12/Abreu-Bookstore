import { Router } from "express"
import { LoginController, SignUpController } from "./auth.controller.js"

const router = Router()

// Login
router.post('/', LoginController)

// Cadastro
router.post('/register', SignUpController)

// Logout
router.post('/logout', (req, res) => res.send('Fazendo o logout'))

// Pegar dados do usuário
router.get('/me', (req, res) => {
    res.send('Pegando dados do usuário')
})

export default router;
