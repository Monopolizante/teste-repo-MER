import express from "express"
import {clientesRouter} from './routers/clientesRouter'
const app = express()
const port = 3000

app.use(express.json())


app.use("/clientes", clientesRouter)
app.listen(port, () => {
    console.log(`Servidor Rodando em http://localhost:${port}`)
})