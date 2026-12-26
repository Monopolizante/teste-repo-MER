import { retornoClientes } from "../interfaces/clientesInterface";
import { clientesRepository } from "../repositories/clientesRepository";

class ClientesServices {
    async getAll(): Promise<retornoClientes[]>{
        const data = await clientesRepository.getAll()
        return data
    }
}

export const clientesServices = new ClientesServices()