import {type Request, type Response} from 'express'
import {clientesServices} from '../services/clientesServices'
import { createClientes, retornoClientes } from '../interfaces/clientesInterface';

class ClientesController {
    async getAll(req: Request, res: Response): Promise<Response> {
        try {
            console.log("Laodas")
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
    async delete(req: Request<{}, {}, retornoClientes>, res: Response): Promise<Response>{
        try {
            const idCliente = req.body.id_cliente
            const data = await clientesServices.delete(idCliente)
            return res.status(201).json(data)
        } catch (error) {
            return res.status(401).json(error)
        }
    } 
}

export const clientesController = new ClientesController()