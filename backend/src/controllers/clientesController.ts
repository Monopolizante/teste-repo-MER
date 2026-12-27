import {type Request, type Response} from 'express'
import {clientesServices} from '../services/clientesServices'
import { createClientes } from '../interfaces/clientesInterface';
import { runInNewContext } from 'node:vm';

class ClientesController {
    async getAll(req: Request, res: Response): Promise<Response> {
        try {
            const data = await clientesServices.getAll()
            return res.status(200).json(data)
        } catch (error) {
            return res.status(500).json(error)
        }
    }
    async create(req: Request<{}, {}, createClientes>, res:Response): Promise<Response>{
        try {
            const infoCliente = req.body
            const data = await clientesServices.create(infoCliente)
            return res.status(201).json(data)
        } catch (error) {
            return res.status(500).json(error)
        }
    }
    async update(req: Request<{}, {}, createClientes>, res: Response): Promise<Response>{
        try {
            const infoCliente = req.body
            const data = await clientesServices.update(infoCliente)
            return res.status(201).json(data)
        } catch (error) {
            return res.status(401).json(error)
        }
    } 
}

export const clientesController = new ClientesController()