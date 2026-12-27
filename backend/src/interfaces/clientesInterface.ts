export interface retornoClientes {
    id_cliente: string
    nome: string,
    email: string,
    perfil: string,
}

export interface createClientes {
    nome: string,
    email: string,
    senha: string,
}



export interface loginClientes{
    email: string,
    senha: string
}