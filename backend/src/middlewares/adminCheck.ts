import { authReq, JwtPayload } from './../interfaces/authInterface';
import jwt from 'jsonwebtoken'
import {type Response, NextFunction} from 'express'

export const adminCheck = (req:authReq, res: Response, next: NextFunction ) => {
    if(req.user?.perfil !== "admin"){
        return res.status(403).json({
            error: "Acesso negado"
        })
    }
    next()
}