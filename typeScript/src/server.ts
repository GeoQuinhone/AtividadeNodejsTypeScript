import express, { NextFunction, Request, Response} from 'express'
import cors from 'cors'
import routes from './routes'
import { ZodError } from 'zod'
const PORT = 3001
const app = express()

app.use(cors())

app.use(express.json())

app.use(routes)

app.use((
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (res.headersSent) {
        return next(error);
    }
    if (error instanceof ZodError){
        res.status(400)
        .send ({
            message: "Erro de validação.",
            issues: error.format()
        })
        return
    }
    console.log(error)
    res.status(500).json({
        erro: "Erro",
        message: "Lascou guri"
    })
    return
})

app.get('/', (requisicao, resposta) => {
    resposta.send('Ola typescript')
})

app.put('/', (requisicao, resposta) => {
    resposta.send('Vamos atualizar o usuario!')
})



app.listen(PORT, () => {
    console.log('Servidor iniciou na PORTA: ' + PORT)
})

