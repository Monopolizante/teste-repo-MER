import { createClientes, retornoClientes } from "../interfaces/clientesInterface";
import { clientesRepository } from "../repositories/clientesRepository";
import 'dotenv/config'
import bcrypt from 'bcrypt'

class ClientesServices {
    async getAll(): Promise<retornoClientes[]>{
        const data = await clientesRepository.getAll()
        return data
    }
    async create(infoCliente: createClientes): Promise<retornoClientes> {
        const senhaNormal = infoCliente.senha
        const SALT_ROUNDS = Number(process.env.SALT_ROUNDS)
        const senhaCriptografada = await bcrypt.hash(senhaNormal, SALT_ROUNDS)
        
        const data = await clientesRepository.create({...infoCliente, senha: senhaCriptografada})
        return data
    }   
}

export const clientesServices = new ClientesServices()