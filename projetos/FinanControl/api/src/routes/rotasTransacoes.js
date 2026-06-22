import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

// 1. Listar todas as transações
router.get('/transacoes', async (req, res) => {
    try {
        const comando = `
            SELECT
                t.id_transacao,
                t.valor,
                t.descricao,
                TO_CHAR(t.data_registro, 'DD/MM/YYYY') AS data_registro, 
                TO_CHAR(t.data_vencimento, 'DD/MM/YYYY') AS data_vencimento, 
                TO_CHAR(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento, 
                t.tipo,
                c.nome AS nome_categoria,
                s.nome AS nome_subcategoria
            FROM transacoes t 
            LEFT JOIN categorias c ON t.id_categoria = c.id_categoria
            LEFT JOIN subcategorias s ON t.id_subcategoria = s.id_subcategoria
            ORDER BY t.data_registro DESC
        `;

        // CORREÇÃO: Removido o [tipo] que não existia aqui
        const transacoes = await BD.query(comando); 
        return res.status(200).json(transacoes.rows);
    } catch (error) {
        console.error('Erro ao listar transacoes:', error.message);
        return res.status(500).json({ error: 'Erro ao listar transacoes' });
    }
});

// 2. Cadastrar nova transação (Ajustado nomes de variáveis e strings)
// Cadastrar nova transação
router.post('/Transacoes', async (req, res) => {
    // Pegue as variáveis que o banco real de transações espera receber
    const { valor, descricao, tipo, data_vencimento, id_categoria, id_subcategoria } = req.body;
    
    try {
        // O comando SQL deve usar apenas colunas que existem na tabela transacoes
        const comando = `
            INSERT INTO transacoes (valor, descricao, tipo, data_vencimento, id_categoria, id_subcategoria) 
            VALUES ($1, $2, $3, $4, $5, $6)
        `;
        
        const valores = [valor, descricao, tipo, data_vencimento, id_categoria, id_subcategoria];
        
        await BD.query(comando, valores);
        return res.status(201).json({ message: 'Transação cadastrada com sucesso.' });
    } catch (error) {
        console.error('Erro ao cadastrar transacao:', error.message);
        return res.status(500).json({ error: 'Erro ao cadastrar transacao: ' + error.message });
    }
});


// 3. Listando transações por tipo (E ou S)
router.get('/Transacoes/tipo/:tipo', async (req, res) => { 
    const { tipo } = req.params;
    try {
        if (tipo !== 'E' && tipo !== 'S') {
            return res.status(400).json({ message: 'Tipo inválido. Use E para entrada ou S para saída' });
        }
        
        const comando = `
            SELECT
                t.id_transacao,
                t.valor,
                t.descricao,
                TO_CHAR(t.data_registro, 'DD/MM/YYYY') AS data_registro, 
                TO_CHAR(t.data_vencimento, 'DD/MM/YYYY') AS data_vencimento, 
                TO_CHAR(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento, 
                t.tipo,
                c.nome AS nome_categoria,
                s.nome AS nome_subcategoria
            FROM transacoes t 
            LEFT JOIN categorias c ON t.id_categoria = c.id_categoria
            LEFT JOIN subcategorias s ON t.id_subcategoria = s.id_subcategoria
            WHERE t.tipo = $1
            ORDER BY t.data_registro DESC
        `;

        // CORREÇÃO: Adicionado [tipo] no argumento da query
        const transacoes = await BD.query(comando, [tipo]);
        return res.status(200).json(transacoes.rows);
    } catch (error) {
        console.error('Erro ao buscar por tipo:', error.message);
        return res.status(500).json({ error: 'Erro ao listar transações por tipo' });
    }
});

// 4. Busca por categoria pelo id_categoria
router.get('/Transacoes/categoria/:id_categoria', async (req, res) => { 
    const { id_categoria } = req.params;
    try {
        const comando = `
            SELECT
                t.id_transacao,
                t.valor,
                t.descricao,
                TO_CHAR(t.data_registro, 'DD/MM/YYYY') AS data_registro, 
                TO_CHAR(t.data_vencimento, 'DD/MM/YYYY') AS data_vencimento, 
                TO_CHAR(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento, 
                t.tipo,
                c.nome AS nome_categoria,
                s.nome AS nome_subcategoria
            FROM transacoes t 
            LEFT JOIN categorias c ON t.id_categoria = c.id_categoria
            LEFT JOIN subcategorias s ON t.id_subcategoria = s.id_subcategoria
            WHERE t.id_categoria = $1
            ORDER BY t.data_registro DESC
        `;

        // CORREÇÃO: Adicionado [id_categoria] na query
        const transacoes = await BD.query(comando, [id_categoria]);
        return res.status(200).json(transacoes.rows);
    } catch (error) {
        console.error('Erro ao buscar por categoria:', error.message);
        return res.status(500).json({ error: 'Erro ao listar transações por categoria' });
    }
});

// 5. Busca por subcategoria pelo id_subcategoria
router.get('/Transacoes/subcategoria/:id_subcategoria', async (req, res) => { 
    const { id_subcategoria } = req.params;
    try {
        const comando = `
            SELECT
                t.id_transacao,
                t.valor,
                t.descricao,
                TO_CHAR(t.data_registro, 'DD/MM/YYYY') AS data_registro, 
                TO_CHAR(t.data_vencimento, 'DD/MM/YYYY') AS data_vencimento, 
                TO_CHAR(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento, 
                t.tipo,
                c.nome AS nome_categoria,
                s.nome AS nome_subcategoria
            FROM transacoes t 
            LEFT JOIN categorias c ON t.id_categoria = c.id_categoria
            LEFT JOIN subcategorias s ON t.id_subcategoria = s.id_subcategoria
            WHERE t.id_subcategoria = $1
            ORDER BY t.data_registro DESC
        `;

        // CORREÇÃO: Adicionado [id_subcategoria] na query
        const transacoes = await BD.query(comando, [id_subcategoria]);
        return res.status(200).json(transacoes.rows);
    } catch (error) {
        console.error('Erro ao buscar por subcategoria:', error.message);
        return res.status(500).json({ error: 'Erro ao listar transações por subcategoria' });
    }
});

// 6. Busca por período (Filtro de datas)
router.get('/Transacoes/periodo', async (req, res) => { 
    const { inicio, fim } = req.query;
    try {
        if (!inicio || !fim) {
            return res.status(400).json({ message: 'Informe as datas de início e fim.' });
        }
        
        const comando = `
            SELECT
                t.id_transacao,
                t.valor,
                t.descricao,
                TO_CHAR(t.data_registro, 'DD/MM/YYYY') AS data_registro, 
                TO_CHAR(t.data_vencimento, 'DD/MM/YYYY') AS data_vencimento, 
                TO_CHAR(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento, 
                t.tipo,
                c.nome AS nome_categoria,
                s.nome AS nome_subcategoria
            FROM transacoes t 
            LEFT JOIN categorias c ON t.id_categoria = c.id_categoria
            LEFT JOIN subcategorias s ON t.id_subcategoria = s.id_subcategoria
            WHERE t.data_registro BETWEEN $1 AND $2
            ORDER BY t.data_registro DESC
        `;

        const transacoes = await BD.query(comando, [inicio, fim]);
        return res.status(200).json(transacoes.rows);
    } catch (error) {
        console.error('Erro ao buscar por período:', error.message);
        return res.status(500).json({ error: 'Erro ao listar transações por período' });
    }
});

// Atualizar uma transação existente
router.put('/transacoes/:id', async (req, res) => {
    const { id } = req.params; // Pega o número 1 da URL
    const { valor, descricao, tipo, id_categoria, id_subcategoria } = req.body;

    try {
        const comando = `
            UPDATE transacoes 
            SET 
                valor = $1, 
                descricao = $2, 
                tipo = $3, 
                id_categoria = $4, 
                id_subcategoria = $5
            WHERE id_transacao = $6
        `;
        
        const valores = [valor, descricao, tipo, id_categoria, id_subcategoria, id];
        const resultado = await BD.query(comando, valores);

        // Verifica se a transação realmente existia e foi atualizada
        if (resultado.rowCount === 0) {
            return res.status(404).json({ error: 'Transação não encontrada.' });
        }

        return res.status(200).json({ message: 'Transação atualizada com sucesso.' });
    } catch (error) {
        console.error('Erro ao atualizar transacao:', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar transação: ' + error.message });
    }
});

export default router;
