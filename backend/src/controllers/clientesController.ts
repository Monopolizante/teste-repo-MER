import {type Request, type Response} from 'express'
import {clientesServices} from '../services/clientesServices'

class ClientesController {
    async getAll(req: Request, res: Response){
        try {
            const data = await clientesServices.getAll()
            return res.json(data).status(200)
        } catch (error) {
            return res.json(error).status(500)
        }
    }
}

export const clientesController = new ClientesController()