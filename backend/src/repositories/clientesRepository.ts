import {knex} from '../connection/knexconnection'
import { createClientes, retornoClientes, tudoClientes } from '../interfaces/clientesInterface';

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
    async getByEmail(emailCliente: string){
        const [data] = await knex<tudoClientes>("clientes").select("*").where({email: emailCliente})
        if(!data){
            throw new Error("Conta não existente")
        }
        return data
    }
    async create(infoCliente: createClientes){
        const [data] = await knex<retornoClientes>("clientes").insert(infoCliente).returning("*")
        console.log(data)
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