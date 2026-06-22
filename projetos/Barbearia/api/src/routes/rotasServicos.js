import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

// Listar serviços ativos
router.get('/servicos', async (req, res) => {
    try {
        const comando = `SELECT * FROM servicos WHERE ativo = true`;
        const servicos = await BD.query(comando);
        return res.status(200).json(servicos.rows);
    } catch (error) {
        console.error('Erro ao listar servicos', error.message);
        return res.status(500).json({ error: 'Erro ao listar servicos' });
    }
});

// Cadastrar serviço
router.post('/servicos', async (req, res) => {
    const { nome, descricao, preco } = req.body;

    try {
        const comando = `
            INSERT INTO servicos (nome, descricao, preco)
            VALUES ($1, $2, $3)
        `;
        await BD.query(comando, [nome, descricao, preco]);

        return res.status(201).json({ message: 'Serviço cadastrado com sucesso.' });
    } catch (error) {
        console.error('Erro ao cadastrar servico', error.message);
        return res.status(500).json({ error: 'Erro ao cadastrar servico' });
    }
});

// PUT - atualizar completamente
router.put('/servicos/:id_servico', async (req, res) => {
    const { id_servico } = req.params;
    const { nome, descricao, preco } = req.body;

    try {
        const existe = await BD.query(
            `SELECT * FROM servicos WHERE id_servico = $1 AND ativo = true`,
            [id_servico]
        );

        if (existe.rows.length === 0) {
            return res.status(404).json({ message: 'Serviço não encontrado' });
        }

        const comando = `
            UPDATE servicos
            SET nome = $1, descricao = $2, preco = $3
            WHERE id_servico = $4
        `;

        await BD.query(comando, [nome, descricao, preco, id_servico]);

        return res.status(200).json({ message: 'Serviço atualizado com sucesso!' });

    } catch (error) {
        console.error('Erro ao atualizar servico', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar servico' });
    }
});

// PATCH - atualização parcial
router.patch('/servicos/:id_servico', async (req, res) => {
    const { id_servico } = req.params;
    const { nome, descricao, preco } = req.body;

    try {
        const existe = await BD.query(
            `SELECT * FROM servicos WHERE id_servico = $1`,
            [id_servico]
        );

        if (existe.rows.length === 0) {
            return res.status(404).json({ message: 'Serviço não encontrado' });
        }

        const campos = [];
        const valores = [];
        let contador = 1;

        if (nome !== undefined) {
            campos.push(`nome = $${contador++}`);
            valores.push(nome);
        }

        if (descricao !== undefined) {
            campos.push(`descricao = $${contador++}`);
            valores.push(descricao);
        }

        if (preco !== undefined) {
            campos.push(`preco = $${contador++}`);
            valores.push(preco);
        }

        if (campos.length === 0) {
            return res.status(400).json({ message: 'Nenhum campo para atualizar' });
        }

        valores.push(id_servico);

        const comando = `
            UPDATE servicos
            SET ${campos.join(', ')}
            WHERE id_servico = $${contador}
        `;

        await BD.query(comando, valores);

        return res.status(200).json({ message: 'Serviço atualizado com sucesso!' });

    } catch (error) {
        console.error('Erro ao atualizar servico', error.message);
        return res.status(500).json({ message: 'Erro interno: ' + error.message });
    }
});

// DELETE (soft delete)
router.delete('/servicos/:id_servico', async (req, res) => {
    const { id_servico } = req.params;

    try {
        const comando = `
            UPDATE servicos
            SET ativo = false
            WHERE id_servico = $1
        `;

        await BD.query(comando, [id_servico]);

        return res.status(200).json({ message: 'Serviço removido com sucesso' });

    } catch (error) {
        console.error('Erro ao remover servico', error.message);
        return res.status(500).json({ message: 'Erro interno: ' + error.message });
    }
});

export default router;