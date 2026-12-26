import { clientesRepository } from "../repositories/clientesRepository";

class ClientesServices {
    async getAll(){
        const data = await clientesRepository.getAll()
        return data
    }
}

export const clientesServices = new ClientesServices()