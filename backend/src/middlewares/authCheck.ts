import jwt from 'jsonwebtoken'
import {NextFunction, response, type Request, type Response} from 'express'
import { authReq, JwtPayload } from '../interfaces/authInterface';


export const authCheck = (req: authReq, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization
    if(!authHeader){
        return res.status(401).json({error: "Autorização não providenciada"})
    }
    const [, token] = authHeader.split(" ")
    if (!token) {
        return res.status(401).json({error: "Formato de token de autenticação inválido"})
    }
    const jwtSecret = process.env.JWT_SECRET
    if(!jwtSecret){
        return res.status(401).json({error: "Erro com chaves de ambiente"})
    }
    
    try {
        const decodedToken = jwt.verify(token, jwtSecret) as JwtPayload
        req.user=decodedToken
        next()
    } catch (error) {
        return res.status(401).json({error: "Token JWT inválido ou expirado"})
    }
    
}