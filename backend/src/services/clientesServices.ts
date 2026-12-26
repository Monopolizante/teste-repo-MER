
class ClientesServices {
    async getAll(){
        const data = await clientesRepository.getAll()
        return data
    }
}

export const clientesServices = ClientesServices