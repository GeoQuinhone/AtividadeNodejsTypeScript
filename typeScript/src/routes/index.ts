import { Router } from "express"

import categorias from "./categorias"

import usuarios from "./usuarios"

import session from "./session"


const routes = Router()

routes.use('/categorias', categorias)

routes.use('/usuarios', usuarios)

routes.use('/session', session)


export default routes 
