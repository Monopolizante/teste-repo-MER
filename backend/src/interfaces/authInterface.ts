import {type Request} from 'express'
export interface JwtPayload {
    id_cliente: string,
    nome: string,
    email: string,
    perfil: string
}
export interface authReq extends Request {
    user?: JwtPayload
}