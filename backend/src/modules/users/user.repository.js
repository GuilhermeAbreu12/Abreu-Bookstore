import { prisma } from "../../database/prisma.js";

// CRUD do usuário
export async function CreateUser(username, email, password){
    try {
        const create = await prisma.user.create({
            data: {
                username: username,
                email: email,
                password: password
            }
        })

        return {success: true}
    } catch(error){
        return {
            success: false, 
            data: { 
                'name': error.name, 
                'code': (
                    error.code 
                        ? error.code 
                        : "No error code was returned"
                ), 
                'message': error.message
            }
        }
    }
}

export async function GetUser(email){
    try {
        const user = await prisma.user.findUnique({
            where: { email: email },
        });
        if (user) return user
    } catch(error){ return error }
    
    return false
}
