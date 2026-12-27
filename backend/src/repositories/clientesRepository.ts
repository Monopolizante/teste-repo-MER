import {knex} from '../connection/knexconnection'
import { createClientes, retornoClientes } from '../interfaces/clientesInterface';

class ClientesRepository {
    async getAll(){
        const data = await knex<retornoClientes[]>("clientes").select(
            "id_cliente",
            "nome_cliente",
            "email",
            "perfil",
            "telefone"
        )
        return data
    }
    async getSenha(email: string){
        const [senha] = await knex("clientes").select("senha").where({email: email})
        return senha
    }
    async create(infoCliente: createClientes){
        const [data] = await knex<retornoClientes>("clientes").insert(infoCliente).returning("*")
        if(!data){
            throw new Error("Erro no servidor, cliente não foi registrado")
        }
        return data
    }
    async update(infoCliente: createClientes){
        const [data] = await knex<retornoClientes>("clientes").insert(infoCliente).where({email: infoCliente.email}).returning("*")
        if(!data){
            throw new Error("Erro no servidor, cliente não foi registrado")
        }
        return data
    }
    async delete(idCliente: string){
        await knex("clientes").delete().where({id_cliente: idCliente})
        return "Usuário deletado com sucesso"
    }
}

export const clientesRepository = new ClientesRepository()