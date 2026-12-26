import Router from "express"
import { clientesController } from "../controllers/clientesController";

export const clientesRouter = Router() 


clientesRouter.get("/", clientesController.getAll)