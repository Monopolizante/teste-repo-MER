import {type Request, type Response} from 'express'
import {clientesServices} from '../services/clientesServices'

class ClientesController {
    async getAll(req: Request, res: Response): Promise<Response> {
        try {
            const data = await clientesServices.getAll()
            return res.status(200).json(data)
        } catch (error) {
            return res.status(500).json(error)
        }
    }
}

export const clientesController = new ClientesController()