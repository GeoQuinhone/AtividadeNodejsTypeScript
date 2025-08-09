import { Router } from "express"

import knex from "./../database/knex"

const routes = Router()

routes.get('/' , (req, res) => {
    knex ('categorias')
        .then((resposta) => {
            res.json({categorias: resposta})
        })
})

routes.post("/", (req, res) => {
    if(!req.body?.nome){
        res.status(404).json({mensagem: "Atributo nome é obrigatorio!"})
        

        return 
    }
    //{nome: "Nome da categoria"}
    knex('categorias').insert(req.body) 
    .then (() => {
        res.json ({message: "Categoria salva =D"})
    })
})

export default routes
