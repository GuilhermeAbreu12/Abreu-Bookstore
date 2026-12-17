/* Modelo de entrada
   
data: { 
    'name': error.name, 
    'code': (
        error.code 
            ? error.code 
            : "No error code was returned"
    ), 
    'message': error.message
}

*/
export default function HandleError(data){
    const { name, code, message } = data
    let errorStatus, errorMessage
    
    if (name === 'PrismaClientKnownRequestError'){
        if (code === "P2002") {
            errorMessage = "Esse e-mail já está cadastrado.";
            errorStatus = 409
        }
    }

    return { errorStatus, errorMessage }
}
