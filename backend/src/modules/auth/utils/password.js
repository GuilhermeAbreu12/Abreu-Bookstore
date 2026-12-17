import bcrypt from "bcryptjs";

export async function HashPassword(password){
    const salt = await bcrypt.genSalt(10); // Protege contra ataque de tabela arco-iris
    const hash = await bcrypt.hash(password, salt); // Faz o hash da senha. Armazene o hash no seu banco de dados de senhas
    return hash;
}

export async function ComparePassword(password, hash){
    // Load hash from your password DB
    return bcrypt.compareSync(password, hash); // true
}
// Pegar senha hash do banco
