import config from './../../../knexfile'

// npm install knex
import knex from 'knex'

const conexao = knex(config.development)

export default conexao 
