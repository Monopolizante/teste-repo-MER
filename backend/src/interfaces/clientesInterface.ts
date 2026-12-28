export interface tudoClientes {
    id_cliente: string,
    nome_cliente: string,
    email: string,
    senha: string
    perfil: string,
    cpf: string,
    telefone: string
}

export interface retornoClientes {
    id_cliente: string
    nome_cliente: string,
    email: string,
    perfil: string,
}
export interface createClientes {
    nome_cliente: string,
    email: string,
    senha: string,
}



export interface loginClientes{
    email: string,
    senha: string
}