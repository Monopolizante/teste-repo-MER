import Router from "express"
import { clientesController } from "../controllers/clientesController";
import { authCheck } from "../middlewares/authCheck";

export const clientesRouter = Router() 


clientesRouter.get("/", clientesController.getAll)
clientesRouter.post("/login", clientesController.login)
clientesRouter.post("/", authCheck, clientesController.create)
clientesRouter.patch("/", authCheck, clientesController.update)
clientesRouter.delete("/", authCheck, clientesController.delete)