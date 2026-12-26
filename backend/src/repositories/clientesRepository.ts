import {knex} from '../connection/knexconnection'
import { retornoClientes } from '../interfaces/clientesInterface';

class ClientesRepository {
    async getAll(){
        const data = knex<retornoClientes[]>("clientes").select("nome, email, perfil, telefone")
        return data
    }
}

export const clientesRepository = new ClientesRepository()