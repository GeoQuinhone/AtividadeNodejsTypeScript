import { Router, Request, Response } from 'express';
import knex from './../database/knex';
import { z } from 'zod';
import { hash } from 'bcrypt';

const router = Router();

router.get('/', (req, res) => {
    knex('usuarios')
        .then((resposta) => {
            res.json({ usuarios: resposta })
        })
})

router.post('/', async (req, res) => {
    const registerBodyChrema = z.object({
        nome: z.string(),
        email: z.string().email(),
        senha: z.string().min(6)
    })
    
    // criar trativa de erros (global)
    const objSalvar = registerBodyChrema.parse(
        req.body
    )

    objSalvar.senha = await hash(objSalvar.senha, 8)

    const id_usuario = await knex ('usuarios').insert(objSalvar)

    const usuarios = await knex ('usuarios')
    .where({
        id: id_usuario[0]
    })
      res.json({usuarios: usuarios})
      return;  
})

   router.put('/', async (req, res) => {
    const objPessoa = req.body;
    const id = req.body.id;

    if (!id) {
        res.status(400).json({ erro: 'ID é obrigatório' });
    }

    try {
        await knex('usuarios').where({ id }).update(objPessoa);
        res.send('Atualizado com sucesso');
    } catch (erro) {
        console.error(erro);
        res.status(500).send('Erro ao atualizar');
    }
});


router.delete('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const count = await knex('usuarios')
      .where({ id })
      .del();

    if (count === 0) {
       res.status(404).json({ erro: 'Usuário não encontrado' });
    }

    res.json({ mensagem: 'Usuário deletado com sucesso' });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao deletar usuário' });
  }
});



export default router;
