import { CreateUser, GetUser } from "../users/user.repository.js"
import { ComparePassword, HashPassword } from "./utils/password.js"
import HandleError from "../utils/handleError.js"

export async function SignUpService(username, email, password){
    // recebe os dados do controller, aplica as regras de negócio e envia ao repository, recebendo o retorno dele
    
    // ===== REGRAS DE NEGÓCIO =====
    
    // nome de usuário com menos de 6 caracteres
    if (username.length < 6){
        return { status: 400, success: false, data: 'Username must have at least 6 characters.'}
    }
    
    // Senha com menos de 6 caracteres
    if (password.length < 6){
        return { status: 400, success: false, data: 'Password must have at least 6 characters.'}
    }
    
    

    // Manda para uma função tentar criar o usuário
    const createUser = await validateUserCreation(username, email, password)

    // ===== TRATAR O RETORNO DO REPOSITORY =====
    // Caso de erro
    let errorStatus, errorMessage
    if (!createUser.success) {
        const error = HandleError(createUser.data)
        errorStatus = error.errorStatus
        errorMessage = error.errorMessage
    }
    // Retorna ao controller um objeto com status, sucesso (sim ou não) e os dados
    return {
        status: errorStatus ?? 201, 
        success: createUser.success, 
        data: errorMessage ?? 'User created successfully'
    }
}

async function validateUserCreation(username, email, password){
    // função: validar dados antes de enviar ao repository

    // Pegar dados do banco
    // Função para pegar dados do repository e verificar se existe um usuário com mesmo email
    const UserAlreadyExists = await GetUser(email)
    
    // Enviar ao repository
    if (UserAlreadyExists){
        return {success: false, data: {'name': 'PrismaClientKnownRequestError', 'code': 'P2002'}}
    }
    else {
        // Dar hash na senha
        const hashedPassword = await HashPassword(password)
        
        const createUser = await CreateUser(username, email, hashedPassword)
        return createUser
    }
}


// Verificar se a senha é igual
export async function LoginService(simplePassword, hashedPassword){
    const isTheSamePassword = await ComparePassword(simplePassword, hashedPassword)
    // usar em outro lugar = const SenhaECorreta = await LoginService(password, UserAlreadyExists.password)
    return isTheSamePassword
}
