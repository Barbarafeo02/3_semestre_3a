import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

// LISTAR AGENDAMENTOS
router.get('/agendamentos', async (req, res) => {
  try {
    const comando = `
      SELECT
        a.id_agendamento,
        TO_CHAR(a.data_hora, 'DD/MM/YYYY') AS data_hora,
        a.status,
        a.id_cliente,
        a.id_servico
      FROM agendamentos a
      ORDER BY a.data_hora DESC
    `;

    const agendamentos = await BD.query(comando);

    return res.status(200).json(agendamentos.rows);
  } catch (error) {
    console.error('Erro ao listar agendamentos', error.message);
    return res.status(500).json({ error: 'Erro ao listar agendamentos' });
  }
});


// CADASTRAR AGENDAMENTO
router.post('/agendamentos', async (req, res) => {
  const { status, id_servico, id_cliente, data_hora } = req.body;

  try {
    const comando = `
      INSERT INTO agendamentos (status, id_servico, id_cliente, data_hora)
      VALUES ($1, $2, $3, $4)
    `;

    const valores = [status, id_servico, id_cliente, data_hora];

    await BD.query(comando, valores);

    return res.status(201).json({ message: 'Agendamento cadastrado com sucesso.' });
  } catch (error) {
    console.error('Erro ao cadastrar agendamento', error.message);
    return res.status(500).json({ error: 'Erro ao cadastrar agendamento' });
  }
});


// LISTAR POR STATUS (corrigido de "tipo")
router.get('/agendamentos/status/:status', async (req, res) => {
  const { status } = req.params;

  try {
    const comando = `
      SELECT
        a.id_agendamento,
        TO_CHAR(a.data_hora, 'DD/MM/YYYY') AS data_hora,
        a.status,
        a.id_cliente,
        a.id_servico
      FROM agendamentos a
      WHERE a.status = $1
      ORDER BY a.data_hora DESC
    `;

    const agendamentos = await BD.query(comando, [status]);

    return res.status(200).json(agendamentos.rows);
  } catch (error) {
    console.error('Erro ao filtrar agendamentos', error.message);
    return res.status(500).json({ error: 'Erro ao filtrar agendamentos' });
  }
});


// BUSCAR POR CLIENTE
router.get('/agendamentos/cliente/:id_cliente', async (req, res) => {
  const { id_cliente } = req.params;

  try {
    const comando = `
      SELECT
        a.id_agendamento,
        TO_CHAR(a.data_hora, 'DD/MM/YYYY') AS data_hora,
        a.status,
        a.id_cliente,
        a.id_servico
      FROM agendamentos a
      WHERE a.id_cliente = $1
      ORDER BY a.data_hora DESC
    `;

    const resultado = await BD.query(comando, [id_cliente]);

    return res.status(200).json(resultado.rows);
  } catch (error) {
    console.error('Erro ao buscar por cliente', error.message);
    return res.status(500).json({ error: 'Erro ao buscar por cliente' });
  }
});


// BUSCAR POR PERÍODO
router.get('/agendamentos/periodo', async (req, res) => {
  const { inicio, fim } = req.query;

  try {
    if (!inicio || !fim) {
      return res.status(400).json({ message: 'Informe as datas de início e fim' });
    }

    const comando = `
      SELECT
        a.id_agendamento,
        TO_CHAR(a.data_hora, 'DD/MM/YYYY') AS data_hora,
        a.status,
        a.id_cliente,
        a.id_servico
      FROM agendamentos a
      WHERE a.data_hora BETWEEN TO_DATE($1, 'DD/MM/YYYY') 
                            AND TO_DATE($2, 'DD/MM/YYYY')
      ORDER BY a.data_hora DESC
    `;

    const resultado = await BD.query(comando, [inicio, fim]);

    return res.status(200).json(resultado.rows);
  } catch (error) {
    console.error('Erro ao buscar por período', error.message);
    return res.status(500).json({ error: 'Erro ao buscar por período' });
  }
});

export default router;