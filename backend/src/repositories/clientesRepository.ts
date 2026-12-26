import {knex} from '../connection/knexconnection'

class ClientesRepository {
    async getAll(){
        const data = knex("clientes").select("*")
        return data
    }
}

export const clientesRepository = new ClientesRepository()