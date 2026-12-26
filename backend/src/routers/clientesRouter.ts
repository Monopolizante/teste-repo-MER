import Router from "express"

const clientesRouter = Router() 


clientesRouter.get("/", clientesController.getAll)