import { SignUpService } from './auth.service.js'

export async function LoginController(req, res){
    const email = req.body.email
    const password = req.body.password
    if (!email || !password) return res.status(400).json({error: 'email and password are required'})
}

export async function SignUpController(req, res){
    // Extrai os dados da request
    const { username, email, password } = req.body

    // Faz a primeira validação
    if (!username) return res.status(400).json({error: "Username is required"})
    if (!email) return res.status(400).json({error: 'email is required'})
    if (!password) return res.status(400).json({error: 'password is required'})

    // Envia ao service
    const result = await SignUpService(username, email, password)

    // Lida com caso de erro vindo do service
    if (!result.success) return res.status(result.status).json({error: result.data})
    
    // Lida com caso de sucesso vindo do service
    return res.status(result.status).json({data: result.data})
}
