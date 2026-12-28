import jwt  from 'jsonwebtoken';
import { createClientes, loginClientes, retornoClientes } from "../interfaces/clientesInterface";
import { clientesRepository } from "../repositories/clientesRepository";
import 'dotenv/config'
import bcrypt from 'bcrypt'

class ClientesServices {
    private async gerarToken(infoCliente: retornoClientes): Promise<string>{
        const JWT_SECRET = process.env.JWT_SECRET
        if(!JWT_SECRET){
            throw new Error("JWT_SECRET não configurado") 
        }
        const token = jwt.sign({
            id_cliente: infoCliente.id_cliente,
            nome: infoCliente.nome_cliente,
            email: infoCliente.email,
            perfil: infoCliente.perfil
        }, JWT_SECRET, {
            expiresIn: "1h"
        })
        return token
    }
    async getAll(): Promise<retornoClientes[]>{
        const data = await clientesRepository.getAll()
        return data
    }
    async login(loginInfo: loginClientes): Promise<{token: string}> {
        const emailCliente = loginInfo.email
        const senhaCliente = loginInfo.senha
        const infoDoBanco = await clientesRepository.getByEmail(emailCliente)
        const verificado = await bcrypt.compare(senhaCliente, infoDoBanco.senha)
        if (!verificado){
            throw new Error("Senha errada, tente novamente")
        } 
        const token = await this.gerarToken({
            id_cliente: infoDoBanco.id_cliente,
            nome_cliente:infoDoBanco.nome_cliente,
            email: infoDoBanco.email,
            perfil: infoDoBanco.perfil
        })
        return {token}
    }
    async create(infoCliente: createClientes): Promise<{token: string}> {
        const senhaNormal = infoCliente.senha
        const SALT_ROUNDS = Number(process.env.SALT_ROUNDS)
        const senhaCriptografada = await bcrypt.hash(senhaNormal, SALT_ROUNDS)
        
        const data = await clientesRepository.create({...infoCliente, senha: senhaCriptografada})
        const token = await this.gerarToken(data)
        
        return {
            token
        }
    }
    async update(infoCliente: createClientes): Promise<retornoClientes>{
        const SALT_ROUNDS = Number(process.env.SALT_ROUNDS)
        const senhaCriptografada = await bcrypt.hash(infoCliente.senha, SALT_ROUNDS)
        const data = await clientesRepository.update({
            ...infoCliente,
            senha: senhaCriptografada
        })
        return data
    }
    async delete(idCliente: string): Promise<string>{
        const data = await clientesRepository.delete(idCliente)
        return data
    }

}

export const clientesServices = new ClientesServices()